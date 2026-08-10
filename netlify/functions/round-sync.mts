import { asc, eq, inArray } from "drizzle-orm";
import { db } from "../../db/index.js";
import { holeScores, roundPlayers, rounds } from "../../db/schema.js";

const headers = { "Cache-Control": "no-store" };

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers });
}

function cleanCode(value: unknown) {
  return typeof value === "string" ? value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24) : "";
}

function cleanText(value: unknown, max = 120) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function rowId(...parts: unknown[]) {
  return parts.map(part => encodeURIComponent(String(part ?? ""))).join(":");
}

// --------------------------------------------------
//  ONE PERSON, ONE NAME
//
//  Two phones only find each other's copy of a hole because both filed it under
//  the same player name. "Jim", "jim" and "Jim " are never three golfers, so the
//  spelling already on the round's card list is the one every row is filed under.
//  Without this a hand-typed player and the same player's own phone end up as two
//  separate rows, and no hole ever has a second copy to be checked against.
// --------------------------------------------------
function nameKey(value: unknown) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

async function rosterNames(code: string) {
  const rows = await db.select({ playerName: roundPlayers.playerName })
    .from(roundPlayers).where(eq(roundPlayers.roundCode, code));
  return rows.map(row => row.playerName);
}

// The card list's spelling of a name, or the name as given when nobody on the
// list answers to it. `known` lets a caller that already holds the roster reuse
// it rather than paying for a second read.
async function canonicalRosterName(code: string, playerName: string, known?: string[]) {
  const wanted = nameKey(playerName);
  if (!wanted) return playerName;
  const roster = known ?? await rosterNames(code);
  return roster.find(name => nameKey(name) === wanted) ?? playerName;
}

async function snapshot(code: string, includeScores = false) {
  const [round] = await db.select().from(rounds).where(eq(rounds.code, code)).limit(1);
  if (!round) return null;
  const players = await db.select().from(roundPlayers)
    .where(eq(roundPlayers.roundCode, code))
    .orderBy(asc(roundPlayers.rosterPosition), asc(roundPlayers.joinedAt), asc(roundPlayers.id));
  // Every recorded copy of every hole, so a device can compare the card it keeps
  // against the card the other player's device kept. Left out of the default
  // snapshot because the roster poll runs every few seconds during play; the
  // clubhouse cross-check asks for it explicitly with ?scores=1.
  const scores = includeScores
    ? await db.select({
        playerName: holeScores.playerName,
        recordedBy: holeScores.recordedBy,
        holeNumber: holeScores.holeNumber,
        grossScore: holeScores.grossScore,
        // Carries the marker's "this is the figure we agreed" stamp, so the
        // player's phone can tell a settled difference from a fresh one.
        notes: holeScores.notes,
        updatedAt: holeScores.updatedAt,
      }).from(holeScores)
        .where(eq(holeScores.roundCode, code))
        .orderBy(asc(holeScores.playerName), asc(holeScores.holeNumber), asc(holeScores.recordedBy))
    : undefined;
  return { round, players, serverTime: new Date().toISOString(), ...(scores ? { scores } : {}) };
}

async function upsertPlayer(code: string, player: Record<string, unknown>) {
  const requestedName = cleanText(player.playerName ?? player.player_name, 80);
  const deviceId = cleanText(player.deviceId ?? player.device_id, 100);
  if (!requestedName || !deviceId) throw new Error("Player name and device are required.");
  // A difference of casing or spacing never means a second golfer, so the row
  // already on the card list is reused rather than a near-duplicate created
  // beside it.
  const playerName = await canonicalRosterName(code, requestedName);
  const requestedPosition = Number(player.rosterPosition ?? player.roster_position);
  const rosterPosition = Number.isInteger(requestedPosition) && requestedPosition >= 0
    ? requestedPosition
    : null;
  const values = {
    id: rowId(code, playerName),
    roundCode: code,
    playerName,
    handicapIndex: player.handicapIndex == null ? null : String(player.handicapIndex),
    courseHcp: player.courseHcp == null || player.courseHcp === ""
      ? null
      : (Number.isFinite(Number(player.courseHcp)) ? Number(player.courseHcp) : null),
    gender: cleanText(player.gender, 12) || "male",
    teeColour: cleanText(player.teeColour ?? player.tee_colour, 40) || "Unknown",
    deviceId,
    noPhone: player.noPhone === true || player.no_phone === true,
    rosterPosition,
    lastSeen: new Date(),
  };
  const updateValues = {
    handicapIndex: values.handicapIndex,
    courseHcp: values.courseHcp,
    gender: values.gender,
    teeColour: values.teeColour,
    deviceId: values.deviceId,
    noPhone: values.noPhone,
    lastSeen: values.lastSeen,
    ...(rosterPosition !== null ? { rosterPosition } : {}),
  };
  await db.insert(roundPlayers).values(values).onConflictDoUpdate({
    target: [roundPlayers.roundCode, roundPlayers.playerName],
    set: updateValues,
  });
  // Handed back so a phone that asked to join as "jim" and landed on the host's
  // "Jim" row knows which spelling to send every hole under from here on.
  return playerName;
}

// --------------------------------------------------
//  LINKING A PHONE TO A HAND-TYPED PLAYER
//
//  The repair for a round already under way with one golfer on the card list
//  twice: once as the slot the host typed in by hand, once as the row that
//  golfer's own phone created when it joined under a different spelling. Every
//  hole filed under either name is re-filed under the surviving one, the spare
//  card-list row is dropped, and the phone takes over the surviving row.
//
//  Where both names hold the same hole, the figure saved most recently wins;
//  a dead heat goes to the row already under the surviving name, so a repair
//  run twice always settles on the same answer.
// --------------------------------------------------
async function mergePlayerIdentity(
  code: string,
  fromName: string,
  toName: string,
  player: Record<string, unknown> | null,
) {
  if (!fromName || !toName) return { error: "Both player names are needed to link a card." };
  const roster = await db.select().from(roundPlayers).where(eq(roundPlayers.roundCode, code));
  const toRow = roster.find(row => nameKey(row.playerName) === nameKey(toName));
  if (!toRow) return { error: `${toName} is not on the card list for round ${code}.` };
  const canonical = toRow.playerName;
  const fromRow = roster.find(row => nameKey(row.playerName) === nameKey(fromName));
  const statements: any[] = [];

  if (fromRow && fromRow.playerName !== canonical) {
    const affected = await db.select().from(holeScores)
      .where(eq(holeScores.roundCode, code));
    const touched = affected.filter(row =>
      nameKey(row.playerName) === nameKey(fromRow.playerName) ||
      nameKey(row.recordedBy) === nameKey(fromRow.playerName) ||
      nameKey(row.playerName) === nameKey(canonical) ||
      nameKey(row.recordedBy) === nameKey(canonical));

    const rename = (name: string) =>
      nameKey(name) === nameKey(fromRow.playerName) ? canonical : name;
    const winners = new Map<string, any>();
    const staleIds: string[] = [];

    touched.forEach(row => {
      const playerName = rename(row.playerName);
      const recordedBy = rename(row.recordedBy);
      const key = [nameKey(playerName), nameKey(recordedBy), row.holeNumber].join("|");
      const already = winners.get(key);
      const alreadyMoved = playerName !== row.playerName || recordedBy !== row.recordedBy;
      if (alreadyMoved) staleIds.push(row.id);
      const candidate = { ...row, playerName, recordedBy, moved: alreadyMoved };
      if (!already) { winners.set(key, candidate); return; }
      const mineAt = new Date(row.updatedAt).getTime();
      const theirsAt = new Date(already.updatedAt).getTime();
      // A tie goes to the copy that is already under the surviving name.
      const takeover = mineAt > theirsAt || (mineAt === theirsAt && !alreadyMoved && already.moved);
      if (takeover) winners.set(key, candidate);
    });

    // Old rows go first, so a row moving onto an id another row is vacating
    // never collides with it.
    if (staleIds.length) {
      statements.push(db.delete(holeScores).where(inArray(holeScores.id, staleIds)));
    }
    winners.forEach(row => {
      if (!row.moved) return;
      const values = {
        id: rowId(code, row.playerName, row.recordedBy, row.holeNumber),
        roundCode: code,
        playerName: row.playerName,
        recordedBy: row.recordedBy,
        holeNumber: row.holeNumber,
        grossScore: row.grossScore,
        confirmed: row.confirmed,
        notes: row.notes,
        updatedAt: row.updatedAt,
      };
      statements.push(db.insert(holeScores).values(values).onConflictDoUpdate({
        target: [holeScores.roundCode, holeScores.playerName, holeScores.recordedBy, holeScores.holeNumber],
        set: {
          grossScore: values.grossScore,
          confirmed: values.confirmed,
          notes: values.notes,
          updatedAt: values.updatedAt,
        },
      }));
    });

    statements.push(db.delete(roundPlayers).where(eq(roundPlayers.id, fromRow.id)));
  }

  // The surviving row now belongs to the phone that asked for the link, so it is
  // no longer a card somebody else is keeping by hand.
  const deviceId = cleanText(player?.deviceId ?? player?.device_id, 100);
  const set: Record<string, unknown> = { noPhone: false, lastSeen: new Date() };
  if (deviceId) set.deviceId = deviceId;
  const handicapIndex = player?.handicapIndex;
  if (handicapIndex != null) set.handicapIndex = String(handicapIndex);
  const courseHcp = Number(player?.courseHcp);
  if (player?.courseHcp != null && player?.courseHcp !== "" && Number.isFinite(courseHcp)) set.courseHcp = courseHcp;
  const gender = cleanText(player?.gender, 12);
  if (gender) set.gender = gender;
  const teeColour = cleanText(player?.teeColour ?? player?.tee_colour, 40);
  if (teeColour) set.teeColour = teeColour;
  statements.push(db.update(roundPlayers).set(set).where(eq(roundPlayers.id, toRow.id)));

  // One transaction, so a half-moved card can never be what the group is left
  // holding. batch() is the transaction the Netlify DB driver supports.
  if (statements.length === 1) await statements[0];
  else await (db as any).batch(statements);

  return { merged: true, playerName: canonical };
}

export default async function handler(req: Request) {
  try {
    if (req.method === "GET") {
      const url = new URL(req.url);
      const code = cleanCode(url.searchParams.get("code"));
      if (!code) return json({ error: "Enter a valid round code." }, 400);
      const scoresFlag = (url.searchParams.get("scores") || "").toLowerCase();
      const includeScores = scoresFlag === "1" || scoresFlag === "true" || scoresFlag === "yes";
      const data = await snapshot(code, includeScores);
      return data ? json(data) : json({ error: `Round ${code} was not found.` }, 404);
    }

    if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
    const body = await req.json() as Record<string, any>;
    const action = cleanText(body.action, 30);
    const code = cleanCode(body.code);
    if (!code) return json({ error: "Enter a valid round code." }, 400);

    if (action === "create") {
      const courseName = cleanText(body.courseName, 160) || "Unknown course";
      const tee = cleanText(body.tee, 40) || "Unknown";
      const roundDate = cleanText(body.roundDate, 10) || new Date().toISOString().slice(0, 10);
      const created = await db.insert(rounds)
        .values({ code, courseName, tee, roundDate, updatedAt: new Date() })
        .onConflictDoNothing({ target: rounds.code })
        .returning({ code: rounds.code });
      if (created.length === 0) {
        return json({ error: "That invite code is already in use. A new code is being generated.", code: "ROUND_CODE_EXISTS" }, 409);
      }
      await upsertPlayer(code, { ...(body.player || {}), rosterPosition: 0 });
      return json(await snapshot(code), 201);
    }

    const [existingRound] = await db.select({ code: rounds.code }).from(rounds).where(eq(rounds.code, code)).limit(1);
    if (!existingRound) return json({ error: `Round ${code} was not found. Check the code and try again.` }, 404);

    if (action === "join" || action === "player") {
      const savedName = await upsertPlayer(code, body.player || {});
      // The spelling the round settled on, so the joining phone can answer to the
      // name the rest of the group already has on its card list.
      return json({ ...(await snapshot(code)), playerName: savedName });
    } else if (action === "merge") {
      const result = await mergePlayerIdentity(
        code,
        cleanText(body.fromName, 80),
        cleanText(body.toName, 80),
        body.player || null,
      );
      if ("error" in result) return json(result, 404);
      return json({ ...(await snapshot(code)), ...result });
    } else if (action === "score") {
      const requestedPlayer = cleanText(body.playerName, 80);
      const requestedRecorder = cleanText(body.recordedBy, 80);
      const holeNumber = Number(body.holeNumber);
      const grossScore = Number(body.grossScore);
      if (!requestedPlayer || !requestedRecorder || !Number.isInteger(holeNumber) || holeNumber < 1 || holeNumber > 18 ||
          !Number.isInteger(grossScore) || grossScore < 1 || grossScore > 30) {
        return json({ error: "The score was incomplete. Re-enter it and tap Save Score again." }, 400);
      }
      // Filed under the card list's spelling of both names, so a hole that sat in
      // a phone's offline queue while the group tidied up a duplicate player still
      // lands on the card it belongs to.
      const roster = await rosterNames(code);
      const playerName = await canonicalRosterName(code, requestedPlayer, roster);
      const recordedBy = await canonicalRosterName(code, requestedRecorder, roster);
      const values = {
        id: rowId(code, playerName, recordedBy, holeNumber),
        roundCode: code,
        playerName,
        recordedBy,
        holeNumber,
        grossScore,
        confirmed: true,
        notes: cleanText(body.notes, 1000) || null,
        updatedAt: new Date(),
      };
      await db.insert(holeScores).values(values).onConflictDoUpdate({
        target: [holeScores.roundCode, holeScores.playerName, holeScores.recordedBy, holeScores.holeNumber],
        set: { grossScore, confirmed: true, notes: values.notes, updatedAt: values.updatedAt },
      });
      return json({ saved: true, updatedAt: values.updatedAt.toISOString() });
    } else {
      return json({ error: "Unsupported round action." }, 400);
    }

    return json(await snapshot(code));
  } catch (error) {
    console.error("Round sync failed", { name: error instanceof Error ? error.name : "UnknownError" });
    return json({ error: "Cloud backup is temporarily unavailable. The score remains saved on this device and retries when connected." }, 503);
  }
}

export const config = { path: "/api/round-sync" };
