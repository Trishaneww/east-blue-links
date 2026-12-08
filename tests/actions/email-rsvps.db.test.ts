import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { confirmEmailRsvp } from '@/actions/rsvps';
import { db } from '@/db/client';
import { rsvps } from '@/db/schema';
import { startSession } from '@/lib/session';
import { insertEvent, resetDatabase } from '../support/database';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/session', () => ({ startSession: vi.fn() }));

const JUSTIN_TOKEN = 'test-token-justin'.padEnd(32, '0');

function buildAnswerForm(status: string) {
  const formData = new FormData();
  formData.set('status', status);
  return formData;
}

async function confirmAndFindRedirect(token: string, eventId: string, status: string) {
  return confirmEmailRsvp(token, eventId, buildAnswerForm(status)).then(
    () => {
      throw new Error('Expected a redirect');
    },
    (redirectError: { digest?: string }) => redirectError.digest?.split(';')[2],
  );
}

function listRsvps() {
  return db.select({ friendId: rsvps.friendId, status: rsvps.status }).from(rsvps);
}

beforeEach(async () => {
  await resetDatabase();
  vi.mocked(startSession).mockClear();
});

afterAll(async () => {
  await db.$client.end();
});

describe('confirmEmailRsvp', () => {
  it('saves the answer, signs the friend in and opens the plan', async () => {
    const event = await insertEvent();

    const redirectPath = await confirmAndFindRedirect(JUSTIN_TOKEN, event.id, 'maybe');

    expect(redirectPath).toBe(`/plans/${event.id}?rsvp=maybe`);
    expect(startSession).toHaveBeenCalledWith('justin', 1);
    expect(await listRsvps()).toEqual([{ friendId: 'justin', status: 'maybe' }]);
  });

  it('replaces the confirm page in history, so Back leaves the plan instead of reopening it', async () => {
    const event = await insertEvent();

    const redirectDigest = await confirmEmailRsvp(JUSTIN_TOKEN, event.id, buildAnswerForm('in')).then(
      () => '',
      (redirectError: { digest?: string }) => redirectError.digest ?? '',
    );

    expect(redirectDigest.split(';')[1]).toBe('replace');
  });

  it('sends an unknown token to ask for a link, without saving anything', async () => {
    const event = await insertEvent();

    expect(await confirmAndFindRedirect('not-a-real-token', event.id, 'in')).toBe('/ask-for-your-link');
    expect(startSession).not.toHaveBeenCalled();
    expect(await listRsvps()).toEqual([]);
  });

  it('goes home without signing in for a plan the friend can’t see or an unknown answer', async () => {
    const hiddenEvent = await insertEvent({ visibility: 'invited', invitedFriendIds: ['trishane'] });
    const event = await insertEvent();

    expect(await confirmAndFindRedirect(JUSTIN_TOKEN, hiddenEvent.id, 'in')).toBe('/');
    expect(await confirmAndFindRedirect(JUSTIN_TOKEN, event.id, 'definitely')).toBe('/');
    expect(startSession).not.toHaveBeenCalled();
    expect(await listRsvps()).toEqual([]);
  });
});
