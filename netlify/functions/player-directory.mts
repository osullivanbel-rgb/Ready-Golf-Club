import { asc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { playerDirectory } from "../../db/schema.js";

const headers = { "Cache-Control": "no-store" };

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers });
}

export default async function handler(req: Request) {
  try {
    if (req.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const players = await db.select().from(playerDirectory).orderBy(asc(playerDirectory.name));
    return json({ players });
  } catch (error) {
    console.error("Player directory request failed", { name: error instanceof Error ? error.name : "UnknownError" });
    return json({ error: "The player directory is temporarily unavailable." }, 503);
  }
}

export const config = { path: "/api/player-directory" };
