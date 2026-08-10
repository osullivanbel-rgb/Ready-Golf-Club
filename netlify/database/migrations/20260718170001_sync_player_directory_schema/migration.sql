CREATE TABLE IF NOT EXISTS "player_directory" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"gender" text DEFAULT 'male' NOT NULL,
	"default_tee" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
