CREATE TYPE "public"."event_visibility" AS ENUM('everyone', 'invited');--> statement-breakpoint
CREATE TABLE "event_invites" (
	"event_id" uuid NOT NULL,
	"friend_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "event_invites_event_id_friend_id_pk" PRIMARY KEY("event_id","friend_id")
);
--> statement-breakpoint
ALTER TABLE "events" ADD COLUMN "visibility" "event_visibility" DEFAULT 'everyone' NOT NULL;--> statement-breakpoint
ALTER TABLE "event_invites" ADD CONSTRAINT "event_invites_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_hangout_single_day" CHECK ("events"."type" = 'trip' OR "events"."end_date" = "events"."start_date");--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_times_match_all_day" CHECK (("events"."is_all_day" AND "events"."start_time" IS NULL AND "events"."end_time" IS NULL) OR (NOT "events"."is_all_day" AND "events"."start_time" IS NOT NULL));