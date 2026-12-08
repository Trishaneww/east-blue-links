import { describe, expect, it } from 'vitest';

import {
  findRsvpStatus,
  formatRsvpCounts,
  groupRsvpsByStatus,
  listGoingFriendIds,
  listPlanAudienceIds,
  listPlansWaitingOnFriend,
} from '@/lib/rsvps';
import { buildCalendarEvent, buildCrewMember } from '../support/factories';

const crewMembers = ['trishane', 'justin', 'archer', 'mark', 'nayer'].map(
  (id) => buildCrewMember({ id }),
);

describe('findRsvpStatus', () => {
  it('finds the friend’s answer, or null when they haven’t answered', () => {
    const event = buildCalendarEvent({
      rsvps: [{ friendId: 'justin', status: 'maybe' }],
    });
    expect(findRsvpStatus(event, 'justin')).toBe('maybe');
    expect(findRsvpStatus(event, 'archer')).toBeNull();
  });
});

describe('listGoingFriendIds', () => {
  it('lists only the friends who said they’re in', () => {
    const event = buildCalendarEvent({
      rsvps: [
        { friendId: 'justin', status: 'in' },
        { friendId: 'archer', status: 'cant' },
        { friendId: 'mark', status: 'in' },
        { friendId: 'nayer', status: 'maybe' },
      ],
    });
    expect(listGoingFriendIds(event)).toEqual(['justin', 'mark']);
  });
});

describe('listPlanAudienceIds', () => {
  it('is the whole crew for a plan everyone can see', () => {
    const event = buildCalendarEvent({ visibility: 'everyone' });
    expect(listPlanAudienceIds(event, crewMembers)).toEqual([
      'trishane',
      'justin',
      'archer',
      'mark',
      'nayer',
    ]);
  });

  it('is only the invite list for an invited-only plan', () => {
    const event = buildCalendarEvent({
      visibility: 'invited',
      invitedFriendIds: ['trishane', 'mark'],
    });
    expect(listPlanAudienceIds(event, crewMembers)).toEqual([
      'trishane',
      'mark',
    ]);
  });
});

describe('groupRsvpsByStatus', () => {
  it('puts each friend in the audience under their answer, in audience order', () => {
    const event = buildCalendarEvent({
      rsvps: [
        { friendId: 'nayer', status: 'in' },
        { friendId: 'trishane', status: 'in' },
        { friendId: 'justin', status: 'maybe' },
        { friendId: 'archer', status: 'cant' },
      ],
    });
    expect(
      groupRsvpsByStatus(event, ['trishane', 'justin', 'archer', 'mark', 'nayer']),
    ).toEqual({
      in: ['trishane', 'nayer'],
      maybe: ['justin'],
      cant: ['archer'],
      unanswered: ['mark'],
    });
  });

  it('leaves out answers from friends outside the audience', () => {
    const event = buildCalendarEvent({
      rsvps: [{ friendId: 'archer', status: 'in' }],
    });
    expect(groupRsvpsByStatus(event, ['trishane'])).toEqual({
      in: [],
      maybe: [],
      cant: [],
      unanswered: ['trishane'],
    });
  });
});

describe('listPlansWaitingOnFriend', () => {
  const today = '2026-12-20';

  it('lists upcoming plans the friend hasn’t answered, keeping their order', () => {
    const answered = buildCalendarEvent({
      title: 'Answered',
      rsvps: [{ friendId: 'justin', status: 'cant' }],
    });
    const later = buildCalendarEvent({
      title: 'Later',
      startDate: '2027-01-02',
      endDate: '2027-01-02',
    });
    const sooner = buildCalendarEvent({ title: 'Sooner' });
    const otherFriendAnswered = buildCalendarEvent({
      title: 'Someone else answered',
      rsvps: [{ friendId: 'archer', status: 'in' }],
    });

    const waitingEvents = listPlansWaitingOnFriend(
      [sooner, answered, later, otherFriendAnswered],
      'justin',
      today,
    );
    expect(waitingEvents.map((event) => event.title)).toEqual([
      'Sooner',
      'Later',
      'Someone else answered',
    ]);
  });

  it('drops plans that ended before today but keeps one that ends today', () => {
    const ended = buildCalendarEvent({ startDate: '2026-12-19', endDate: '2026-12-19' });
    const endsToday = buildCalendarEvent({ startDate: today, endDate: today });
    const tripUnderway = buildCalendarEvent({
      type: 'trip',
      startDate: '2026-12-18',
      endDate: '2026-12-22',
    });

    expect(
      listPlansWaitingOnFriend([ended, endsToday, tripUnderway], 'justin', today),
    ).toEqual([endsToday, tripUnderway]);
  });
});

describe('formatRsvpCounts', () => {
  it('counts who’s going and who’s a maybe', () => {
    const event = buildCalendarEvent({
      rsvps: [
        { friendId: 'justin', status: 'in' },
        { friendId: 'archer', status: 'in' },
        { friendId: 'mark', status: 'maybe' },
        { friendId: 'nayer', status: 'cant' },
      ],
    });
    expect(formatRsvpCounts(event)).toBe('2 going, 1 maybe');
  });

  it('leaves out maybes when there are none, and says when nobody has answered', () => {
    expect(
      formatRsvpCounts(buildCalendarEvent({ rsvps: [{ friendId: 'justin', status: 'in' }] })),
    ).toBe('1 going');
    expect(formatRsvpCounts(buildCalendarEvent())).toBe('No answers yet');
  });
});
