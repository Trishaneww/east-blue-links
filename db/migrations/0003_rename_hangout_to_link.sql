ALTER TYPE "public"."event_type" RENAME VALUE 'hangout' TO 'link';--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "type" SET DEFAULT 'link';--> statement-breakpoint
ALTER TABLE "events" RENAME CONSTRAINT "events_hangout_single_day" TO "events_link_single_day";
