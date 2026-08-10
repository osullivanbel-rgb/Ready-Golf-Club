CREATE TABLE "rounds" (
  "code" text PRIMARY KEY NOT NULL,
  "course_name" text NOT NULL,
  "tee" text NOT NULL,
  "round_date" text NOT NULL,
  "current_hole" integer DEFAULT 1 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "round_players" (
  "id" text PRIMARY KEY NOT NULL,
  "round_code" text NOT NULL REFERENCES "rounds"("code") ON DELETE cascade,
  "player_name" text NOT NULL,
  "handicap_index" text,
  "course_hcp" integer,
  "gender" text DEFAULT 'male' NOT NULL,
  "tee_colour" text DEFAULT 'Unknown' NOT NULL,
  "device_id" text NOT NULL,
  "no_phone" boolean DEFAULT false NOT NULL,
  "joined_at" timestamp with time zone DEFAULT now() NOT NULL,
  "last_seen" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX "round_players_round_name_unique" ON "round_players" ("round_code", "player_name");

CREATE TABLE "hole_scores" (
  "id" text PRIMARY KEY NOT NULL,
  "round_code" text NOT NULL REFERENCES "rounds"("code") ON DELETE cascade,
  "player_name" text NOT NULL,
  "recorded_by" text NOT NULL,
  "hole_number" integer NOT NULL,
  "gross_score" integer NOT NULL,
  "confirmed" boolean DEFAULT false NOT NULL,
  "notes" text,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX "hole_scores_recording_unique" ON "hole_scores" ("round_code", "player_name", "recorded_by", "hole_number");
