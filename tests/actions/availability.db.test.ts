import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { setAvailability } from '@/actions/availability';
import { db } from '@/db/client';
import { availability } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { insertProfile, resetDatabase } from '../support/database';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/current-friend', () => ({ requireCurrentFriend: vi.fn() }));

function listAvailability() {
  return db
    .select({
      friendId: availability.friendId,
      date: availability.date,
      status: availability.status,
    })
    .from(availability);
}

beforeEach(async () => {
  await resetDatabase();
  vi.mocked(requireCurrentFriend).mockResolvedValue({
    id: 'justin',
  } as Awaited<ReturnType<typeof requireCurrentFriend>>);
});

afterAll(async () => {
  await db.$client.end();
});

describe('setAvailability', () => {
  it('saves a day and then updates it in place', async () => {
    await insertProfile({ friendId: 'justin', homeFrom: '2026-12-18', homeTo: '2027-01-20' });

    await setAvailability('2026-12-24', 'busy');
    await setAvailability('2026-12-24', 'away');

    expect(await listAvailability()).toEqual([
      { friendId: 'justin', date: '2026-12-24', status: 'away' },
    ]);
  });

  it('refuses a day outside the friend’s home dates', async () => {
    await insertProfile({ friendId: 'justin', homeFrom: '2026-12-18', homeTo: '2027-01-20' });

    await expect(setAvailability('2026-12-10', 'busy')).rejects.toThrow(
      'That day is outside your home dates',
    );
    expect(await listAvailability()).toEqual([]);
  });

  it('rejects a day outside Dec 1 – Jan 31 or an unknown status', async () => {
    await insertProfile({ friendId: 'justin' });

    await expect(setAvailability('2027-02-01', 'busy')).rejects.toThrow();
    await expect(setAvailability('2026-12-24', 'sleeping')).rejects.toThrow();
    expect(await listAvailability()).toEqual([]);
  });
});
