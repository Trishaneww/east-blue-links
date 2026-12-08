import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { createEvent, updateEvent } from '@/actions/events';
import { db } from '@/db/client';
import { requireCurrentFriend } from '@/lib/current-friend';
import { sendEmails, type EmailMessage } from '@/lib/email';
import { findVisibleEvent } from '@/lib/events';
import { buildNewPlanForm, buildPlanFormFromEvent } from '@/lib/plan-form';
import { insertProfile, resetDatabase } from '../support/database';

const afterCallbacks: (() => Promise<void>)[] = [];

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('next/server', () => ({
  after: (callback: () => Promise<void>) => afterCallbacks.push(callback),
}));
vi.mock('@/lib/current-friend', () => ({ requireCurrentFriend: vi.fn() }));
vi.mock('@/lib/email', () => ({ sendEmails: vi.fn() }));

function signInAs(friendId: string) {
  vi.mocked(requireCurrentFriend).mockResolvedValue({
    id: friendId,
  } as Awaited<ReturnType<typeof requireCurrentFriend>>);
}

async function runAfterCallbacks() {
  while (afterCallbacks.length > 0) await afterCallbacks.shift()!();
}

function listSentEmails(): EmailMessage[] {
  return vi.mocked(sendEmails).mock.calls.flatMap(([emailMessages]) => emailMessages);
}

beforeEach(async () => {
  await resetDatabase();
  afterCallbacks.length = 0;
  vi.mocked(sendEmails).mockClear();
  signInAs('trishane');
});

afterAll(async () => {
  await db.$client.end();
});

describe('createEvent', () => {
  it('invites everyone else who has emails on, with their own RSVP links', async () => {
    await insertProfile({ friendId: 'archer', hasEmailOptIn: false });

    const { eventId } = await createEvent({ ...buildNewPlanForm('2026-12-23'), title: 'Wings' });
    await runAfterCallbacks();

    const sentEmails = listSentEmails();
    expect(sentEmails.map((email) => email.to)).toEqual(['justin@example.test']);
    expect(sentEmails[0].subject).toBe('Trishane added Wings');
    expect(sentEmails[0].html).toContain(`https://eastblue.test/rsvp/${eventId}/in?token=test-token-justin`);
    expect(sentEmails[0].text).toContain('Trishane added a new link');
  });

  it('invites only the invite list for an invited-only plan', async () => {
    await createEvent({
      ...buildNewPlanForm('2026-12-23'),
      title: 'Secret santa',
      visibility: 'invited',
      invitedFriendIds: ['archer'],
    });
    await runAfterCallbacks();

    expect(listSentEmails().map((email) => email.to)).toEqual(['archer@example.test']);
  });
});

describe('updateEvent', () => {
  async function createWings() {
    const { eventId } = await createEvent({ ...buildNewPlanForm('2026-12-23'), title: 'Wings' });
    await runAfterCallbacks();
    vi.mocked(sendEmails).mockClear();
    const event = await findVisibleEvent('trishane', eventId);
    return event!;
  }

  it('sends an update when the date or time changes', async () => {
    const event = await createWings();
    signInAs('justin');

    await updateEvent(event.id, { ...buildPlanFormFromEvent(event), startDate: '2026-12-24', endDate: '2026-12-24' });
    await runAfterCallbacks();

    const sentEmails = listSentEmails();
    expect(sentEmails.map((email) => email.to)).toEqual(['trishane@example.test', 'archer@example.test']);
    expect(sentEmails[0].subject).toBe('Wings moved to Thu, Dec 24');
    expect(sentEmails[0].text).toContain('Was Wed, Dec 23');
  });

  it('sends nothing for other edits', async () => {
    const event = await createWings();

    await updateEvent(event.id, { ...buildPlanFormFromEvent(event), title: 'Wings at Boston Pizza' });
    await runAfterCallbacks();

    expect(sendEmails).not.toHaveBeenCalled();
  });
});
