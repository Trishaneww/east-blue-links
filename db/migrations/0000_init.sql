CREATE TYPE "public"."activity_action" AS ENUM('created', 'edited', 'deleted', 'restored', 'rsvp', 'photo', 'avatar');--> statement-breakpoint
CREATE TYPE "public"."availability_status" AS ENUM('free', 'busy', 'away');--> statement-breakpoint
CREATE TYPE "public"."event_type" AS ENUM('hangout', 'trip');--> statement-breakpoint
CREATE TYPE "public"."rsvp_status" AS ENUM('in', 'maybe', 'cant');--> statement-breakpoint
CREATE TABLE "activity" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_id" uuid,
	"friend_id" text NOT NULL,
	"action" "activity_action" NOT NULL,
	"changes" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "availability" (
	"friend_id" text NOT NULL,
	"date" date NOT NULL,
	"status" "availability_status" NOT NULL,
	CONSTRAINT "availability_friend_id_date_pk" PRIMARY KEY("friend_id","date")
);
--> statement-breakpoint
CREATE TABLE "events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"type" "event_type" DEFAULT 'hangout' NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"start_time" time,
	"end_time" time,
	"is_all_day" boolean DEFAULT false NOT NULL,
	"location" text,
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp with time zone,
	"deleted_at" timestamp with time zone,
	"deleted_by" text,
	CONSTRAINT "events_start_date_in_range" CHECK ("events"."start_date" >= '2026-12-01'),
	CONSTRAINT "events_end_date_in_range" CHECK ("events"."end_date" <= '2027-01-31'),
	CONSTRAINT "events_end_date_after_start" CHECK ("events"."end_date" >= "events"."start_date")
);
--> statement-breakpoint
CREATE TABLE "photos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_id" uuid NOT NULL,
	"url" text NOT NULL,
	"uploaded_by" text NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "profiles" (
	"friend_id" text PRIMARY KEY NOT NULL,
	"avatar_id" text,
	"has_email_opt_in" boolean DEFAULT true NOT NULL,
	"home_from" date,
	"home_to" date,
	"coming_from" text,
	"onboarded_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "profiles_avatar_id_unique" UNIQUE("avatar_id"),
	CONSTRAINT "profiles_avatar_id_known" CHECK ("profiles"."avatar_id" IN ('luffy', 'zoro', 'chopper', 'nami', 'usopp', 'sanji', 'robin', 'ace', 'buggy', 'bonclay', 'laboon')),
	CONSTRAINT "profiles_home_to_after_home_from" CHECK ("profiles"."home_to" >= "profiles"."home_from")
);
--> statement-breakpoint
CREATE TABLE "rsvps" (
	"event_id" uuid NOT NULL,
	"friend_id" text NOT NULL,
	"status" "rsvp_status" NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rsvps_event_id_friend_id_pk" PRIMARY KEY("event_id","friend_id")
);
--> statement-breakpoint
ALTER TABLE "activity" ADD CONSTRAINT "activity_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photos" ADD CONSTRAINT "photos_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rsvps" ADD CONSTRAINT "rsvps_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "activity_created_at_idx" ON "activity" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "activity_event_id_idx" ON "activity" USING btree ("event_id");--> statement-breakpoint
CREATE INDEX "events_start_date_idx" ON "events" USING btree ("start_date");--> statement-breakpoint
CREATE INDEX "photos_event_id_idx" ON "photos" USING btree ("event_id");