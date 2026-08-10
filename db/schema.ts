import { boolean, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const rounds = pgTable("rounds", {
  code: text("code").primaryKey(),
  courseName: text("course_name").notNull(),
  tee: text("tee").notNull(),
  roundDate: text("round_date").notNull(),
  currentHole: integer("current_hole").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const roundPlayers = pgTable("round_players", {
  id: text("id").primaryKey(),
  roundCode: text("round_code").notNull().references(() => rounds.code, { onDelete: "cascade" }),
  playerName: text("player_name").notNull(),
  handicapIndex: text("handicap_index"),
  courseHcp: integer("course_hcp"),
  gender: text("gender").notNull().default("male"),
  teeColour: text("tee_colour").notNull().default("Unknown"),
  deviceId: text("device_id").notNull(),
  noPhone: boolean("no_phone").notNull().default(false),
  rosterPosition: integer("roster_position"),
  joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  lastSeen: timestamp("last_seen", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("round_players_round_name_unique").on(table.roundCode, table.playerName),
]);

export const holeScores = pgTable("hole_scores", {
  id: text("id").primaryKey(),
  roundCode: text("round_code").notNull().references(() => rounds.code, { onDelete: "cascade" }),
  playerName: text("player_name").notNull(),
  recordedBy: text("recorded_by").notNull(),
  holeNumber: integer("hole_number").notNull(),
  grossScore: integer("gross_score").notNull(),
  confirmed: boolean("confirmed").notNull().default(false),
  notes: text("notes"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("hole_scores_recording_unique").on(
    table.roundCode,
    table.playerName,
    table.recordedBy,
    table.holeNumber,
  ),
]);

export const playerDirectory = pgTable("player_directory", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  gender: text("gender").notNull().default("male"),
  defaultTee: text("default_tee").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
