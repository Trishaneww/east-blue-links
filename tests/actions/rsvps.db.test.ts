import { eq } from 'drizzle-orm';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { setRsvp } from '@/actions/rsvps';
import { db } from '@/db/client';
import { activity, rsvps } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { insertEvent, resetDatabase } from '../support/database';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/current-friend', () => ({ requireCurrentFriend: vi.fn() }));

function signInAs(friendId: string) {
  vi.mocked(requireCurrentFriend).mockResolvedValue({
    id: friendId,
  } as Awaited<ReturnType<typeof requireCurrentFriend>>);
}

function listRsvps() {
  return db
    .select({ eventId: rsvps.eventId, friendId: rsvps.friendId, status: rsvps.status })
    .from(rsvps);
}

function listRsvpActivity() {
  return db
    .select({ friendId: activity.friendId, changes: activity.changes })
    .from(activity)
    .where(eq(activity.action, 'rsvp'))
    .orderBy(activity.createdAt);
}

beforeEach(async () => {
  await resetDatabase();
  signInAs('justin');
});

afterAll(async () => {
  await db.$client.end();
});

describe('setRsvp', () => {
  it('saves a first answer and logs it in activity', async () => {
    const event = await insertEvent();

    await setRsvp(event.id, 'maybe');

    expect(await listRsvps()).toEqual([
      { eventId: event.id, friendId: 'justin', status: 'maybe' },
    ]);
    expect(await listRsvpActivity()).toEqual([
      { friendId: 'justin', changes: { status: [null, 'maybe'] } },
    ]);
  });

  it('changes an answer in place and logs the change', async () => {
    const event = await insertEvent();

    await setRsvp(event.id, 'maybe');
    await setRsvp(event.id, 'in');

    expect(await listRsvps()).toEqual([
      { eventId: event.id, friendId: 'justin', status: 'in' },
    ]);
    expect((await listRsvpActivity()).map((row) => row.changes)).toEqual([
      { status: [null, 'maybe'] },
      { status: ['maybe', 'in'] },
    ]);
  });

  it('does nothing when the answer is the same', async () => {
    const event = await insertEvent();

    await setRsvp(event.id, 'cant');
    await setRsvp(event.id, 'cant');

    expect(await listRsvpActivity()).toHaveLength(1);
  });

  it('keeps each friend’s answer separate', async () => {
    const event = await insertEvent();

    await setRsvp(event.id, 'in');
    signInAs('archer');
    await setRsvp(event.id, 'cant');

    expect(await listRsvps()).toEqual(
      expect.arrayContaining([
        { eventId: event.id, friendId: 'justin', status: 'in' },
        { eventId: event.id, friendId: 'archer', status: 'cant' },
      ]),
    );
  });

  it('lets an invited friend answer an invited-only plan', async () => {
    const event = await insertEvent({
      visibility: 'invited',
      invitedFriendIds: ['trishane', 'justin'],
    });

    await setRsvp(event.id, 'in');

    expect(await listRsvps()).toHaveLength(1);
  });

  it('refuses an invited-only plan the friend isn’t invited to', async () => {
    const event = await insertEvent({
      visibility: 'invited',
      invitedFriendIds: ['trishane'],
    });

    await expect(setRsvp(event.id, 'in')).rejects.toThrow('No plan to answer');
    expect(await listRsvps()).toEqual([]);
  });

  it('refuses a deleted plan', async () => {
    const event = await insertEvent({
      deletedAt: new Date(),
      deletedBy: 'trishane',
    });

    await expect(setRsvp(event.id, 'in')).rejects.toThrow('No plan to answer');
  });

  it('rejects an unknown status or a malformed plan id', async () => {
    const event = await insertEvent();

    await expect(setRsvp(event.id, 'definitely')).rejects.toThrow();
    await expect(setRsvp('not-a-uuid', 'in')).rejects.toThrow();
    expect(await listRsvps()).toEqual([]);
  });
});
