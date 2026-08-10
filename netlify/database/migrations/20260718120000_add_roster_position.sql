ALTER TABLE "round_players" ADD COLUMN IF NOT EXISTS "roster_position" integer;

WITH ordered_players AS (
  SELECT
    "id",
    ROW_NUMBER() OVER (
      PARTITION BY "round_code"
      ORDER BY "joined_at", "id"
    ) - 1 AS "position"
  FROM "round_players"
)
UPDATE "round_players"
SET "roster_position" = ordered_players."position"
FROM ordered_players
WHERE "round_players"."id" = ordered_players."id"
  AND "round_players"."roster_position" IS NULL;
