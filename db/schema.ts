import { sql } from 'drizzle-orm';
import {
  boolean,
  check,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  time,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

import { ACTIVITY_ACTIONS } from '@/constants/activity';
import { AVAILABILITY_STATUSES } from '@/constants/availability';
import { AVATAR_OPTIONS, type AvatarId } from '@/constants/avatars';
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from '@/constants/calendar';
import { EVENT_TYPES, EVENT_VISIBILITIES } from '@/constants/events';
import { RSVP_STATUSES } from '@/constants/rsvps';

export const eventTypeEnum = pgEnum('event_type', EVENT_TYPES);
export const eventVisibilityEnum = pgEnum(
  'event_visibility',
  EVENT_VISIBILITIES,
);
export const rsvpStatusEnum = pgEnum('rsvp_status', RSVP_STATUSES);
export const availabilityStatusEnum = pgEnum(
  'availability_status',
  AVAILABILITY_STATUSES,
);
export const activityActionEnum = pgEnum('activity_action', ACTIVITY_ACTIONS);

const AVATAR_SQL_LIST = AVATAR_OPTIONS.map((avatar) => `'${avatar.id}'`).join(
  ', ',
);

const buildCreatedAtColumn = () =>
  timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

export const events = pgTable(
  'events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: text('title').notNull(),
    type: eventTypeEnum('type').notNull().default('link'),
    visibility: eventVisibilityEnum('visibility').notNull().default('everyone'),
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    startTime: time('start_time'),
    endTime: time('end_time'),
    isAllDay: boolean('is_all_day').notNull().default(false),
    location: text('location'),
    notes: text('notes'),
    createdBy: text('created_by').notNull(),
    createdAt: buildCreatedAtColumn(),
    updatedBy: text('updated_by'),
    updatedAt: timestamp('updated_at', { withTimezone: true }),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
    deletedBy: text('deleted_by'),
  },
  (table) => [
    check(
      'events_start_date_in_range',
      sql`${table.startDate} >= ${sql.raw(`'${CALENDAR_START_DATE}'`)}`,
    ),
    check(
      'events_end_date_in_range',
      sql`${table.endDate} <= ${sql.raw(`'${CALENDAR_END_DATE}'`)}`,
    ),
    check(
      'events_end_date_after_start',
      sql`${table.endDate} >= ${table.startDate}`,
    ),
    check(
      'events_link_single_day',
      sql`${table.type} = 'trip' OR ${table.endDate} = ${table.startDate}`,
    ),
    check(
      'events_times_match_all_day',
      sql`(${table.isAllDay} AND ${table.startTime} IS NULL AND ${table.endTime} IS NULL) OR (NOT ${table.isAllDay} AND ${table.startTime} IS NOT NULL)`,
    ),
    index('events_start_date_idx').on(table.startDate),
  ],
);

export const eventInvites = pgTable(
  'event_invites',
  {
    eventId: uuid('event_id')
      .notNull()
      .references(() => events.id),
    friendId: text('friend_id').notNull(),
    createdAt: buildCreatedAtColumn(),
  },
  (table) => [primaryKey({ columns: [table.eventId, table.friendId] })],
);

export const profiles = pgTable(
  'profiles',
  {
    friendId: text('friend_id').primaryKey(),
    avatarId: text('avatar_id')
      .$type<AvatarId>()
      .unique('profiles_avatar_id_unique'),
    hasEmailOptIn: boolean('has_email_opt_in').notNull().default(true),
    homeFrom: date('home_from'),
    homeTo: date('home_to'),
    comingFrom: text('coming_from'),
    onboardedAt: timestamp('onboarded_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      'profiles_avatar_id_known',
      sql`${table.avatarId} IN (${sql.raw(AVATAR_SQL_LIST)})`,
    ),
    check(
      'profiles_home_to_after_home_from',
      sql`${table.homeTo} >= ${table.homeFrom}`,
    ),
    check(
      'profiles_onboarded_complete',
      sql`${table.onboardedAt} IS NULL OR (${table.homeFrom} IS NOT NULL AND ${table.homeTo} IS NOT NULL AND ${table.avatarId} IS NOT NULL)`,
    ),
  ],
);

export const rsvps = pgTable(
  'rsvps',
  {
    eventId: uuid('event_id')
      .notNull()
      .references(() => events.id),
    friendId: text('friend_id').notNull(),
    status: rsvpStatusEnum('status').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.eventId, table.friendId] })],
);

export const availability = pgTable(
  'availability',
  {
    friendId: text('friend_id').notNull(),
    date: date('date').notNull(),
    status: availabilityStatusEnum('status').notNull(),
  },
  (table) => [primaryKey({ columns: [table.friendId, table.date] })],
);

export const activity = pgTable(
  'activity',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id').references(() => events.id),
    friendId: text('friend_id').notNull(),
    action: activityActionEnum('action').notNull(),
    changes: jsonb('changes').$type<Record<string, [unknown, unknown]>>(),
    createdAt: buildCreatedAtColumn(),
  },
  (table) => [
    index('activity_created_at_idx').on(table.createdAt),
    index('activity_event_id_idx').on(table.eventId),
  ],
);

export const photos = pgTable(
  'photos',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id')
      .notNull()
      .references(() => events.id),
    url: text('url').notNull(),
    uploadedBy: text('uploaded_by').notNull(),
    width: integer('width').notNull(),
    height: integer('height').notNull(),
    createdAt: buildCreatedAtColumn(),
  },
  (table) => [index('photos_event_id_idx').on(table.eventId)],
);
