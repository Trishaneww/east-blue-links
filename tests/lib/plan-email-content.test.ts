import { render } from '@react-email/render';
import { createElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import PlanEmail from '@/emails/plan-email';
import {
  buildPlanEmailContent,
  listPlanEmailRecipientIds,
} from '@/lib/plan-email-content';
import { buildCalendarEvent, buildCrewMember } from '../support/factories';

const crewMembers = [
  buildCrewMember({ id: 'trishane', name: 'Trishane', avatarId: 'luffy' }),
  buildCrewMember({ id: 'justin', name: 'Justin' }),
  buildCrewMember({ id: 'archer', name: 'Archer', hasEmailOptIn: false }),
  buildCrewMember({ id: 'mark', name: 'Mark' }),
];
const [trishane] = crewMembers;

beforeEach(() => {
  vi.stubEnv('APP_URL', 'https://eastblue.test');
});

describe('listPlanEmailRecipientIds', () => {
  it('emails everyone who can see the plan, except the person who changed it and anyone opted out', () => {
    const event = buildCalendarEvent();
    expect(listPlanEmailRecipientIds(event, crewMembers, 'trishane')).toEqual(['justin', 'mark']);
  });

  it('emails only the invite list for an invited-only plan', () => {
    const event = buildCalendarEvent({
      visibility: 'invited',
      invitedFriendIds: ['trishane', 'mark', 'archer'],
    });
    expect(listPlanEmailRecipientIds(event, crewMembers, 'trishane')).toEqual(['mark']);
  });
});

describe('buildPlanEmailContent', () => {
  const event = buildCalendarEvent({
    id: '00000000-0000-4000-8000-000000000001',
    title: 'Skating at Town Square',
    notes: 'Bring skates or rent them at the rink',
    location: 'Town Square',
    startDate: '2026-12-20',
    endDate: '2026-12-20',
    startTime: '19:00:00',
    rsvps: [{ friendId: 'trishane', status: 'in' }],
  });

  it('builds an invite with the recipient’s own RSVP links', () => {
    const { subject, props } = buildPlanEmailContent({
      type: 'invite',
      event,
      previousEvent: null,
      actor: trishane,
      recipientToken: 'justin token/1',
      crewMembers,
    });

    expect(subject).toBe('Trishane added Skating at Town Square');
    expect(props).toMatchObject({
      heading: 'You’re invited',
      subheading: 'Trishane added a new link',
      summary: 'Skating at Town Square. Bring skates or rent them at the rink',
      dateLabel: 'Sun, Dec 20',
      timeLabel: '7:00 PM',
      previousWhenLabel: null,
      location: 'Town Square',
      goingLabel: '1 of 4 going so far',
      calendarUrl: 'https://eastblue.test/',
      headerImageUrl: 'https://eastblue.test/email/plan-header.png',
    });
    expect(props.rsvpUrls).toEqual({
      in: `https://eastblue.test/rsvp/${event.id}/in?token=justin%20token%2F1`,
      maybe: `https://eastblue.test/rsvp/${event.id}/maybe?token=justin%20token%2F1`,
      cant: `https://eastblue.test/rsvp/${event.id}/cant?token=justin%20token%2F1`,
    });
    expect(props.goingFriends).toEqual([
      {
        id: 'trishane',
        name: 'Trishane',
        initial: 'T',
        avatarUrl: 'https://eastblue.test/avatars/luffy.png',
        color: '#0A2540',
      },
    ]);
  });

  it('builds an update that shows the old time', () => {
    const previousEvent = { ...event, startDate: '2026-12-19', endDate: '2026-12-19', startTime: '18:00:00' };
    const { subject, props } = buildPlanEmailContent({
      type: 'update',
      event,
      previousEvent,
      actor: trishane,
      recipientToken: 'token',
      crewMembers,
    });

    expect(subject).toBe('Skating at Town Square moved to Sun, Dec 20');
    expect(props.heading).toBe('Plan changed');
    expect(props.previousWhenLabel).toBe('Was Sat, Dec 19 · 6:00 PM');
  });

  it('renders the email with the buttons linked', async () => {
    const { props } = buildPlanEmailContent({
      type: 'invite',
      event,
      previousEvent: null,
      actor: trishane,
      recipientToken: 'token',
      crewMembers,
    });
    const html = await render(createElement(PlanEmail, props));

    expect(html).toContain('You’re invited');
    expect(html).toContain(props.rsvpUrls.in);
    expect(html).toContain(props.rsvpUrls.cant);
    expect(html).toContain('https://eastblue.test/email/plan-header.png');
  });
});
