import { asc, eq } from "drizzle-orm";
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
  const playerName = cleanText(player.playerName ?? player.player_name, 80);
  const deviceId = cleanText(player.deviceId ?? player.device_id, 100);
  if (!playerName || !deviceId) throw new Error("Player name and device are required.");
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
      await upsertPlayer(code, body.player || {});
    } else if (action === "score") {
      const playerName = cleanText(body.playerName, 80);
      const recordedBy = cleanText(body.recordedBy, 80);
      const holeNumber = Number(body.holeNumber);
      const grossScore = Number(body.grossScore);
      if (!playerName || !recordedBy || !Number.isInteger(holeNumber) || holeNumber < 1 || holeNumber > 18 ||
          !Number.isInteger(grossScore) || grossScore < 1 || grossScore > 30) {
        return json({ error: "The score was incomplete. Re-enter it and tap Save Score again." }, 400);
      }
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
