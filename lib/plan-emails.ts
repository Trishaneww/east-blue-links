import 'server-only';

import { render } from '@react-email/render';
import { createElement } from 'react';

import PlanEmail from '@/emails/plan-email';
import { findCrewMember, listCrewMembers } from '@/lib/crew';
import { sendEmails } from '@/lib/email';
import { findVisibleEvent, type CalendarEvent } from '@/lib/events';
import { findFriendById } from '@/lib/friends';
import {
  buildPlanEmailContent,
  listPlanEmailRecipientIds,
  type PlanEmailType,
} from '@/lib/plan-email-content';

export async function sendPlanEmails(
  type: PlanEmailType,
  eventId: string,
  actorId: string,
  previousEvent: CalendarEvent | null = null,
) {
  const [event, crewMembers] = await Promise.all([
    findVisibleEvent(actorId, eventId),
    listCrewMembers(),
  ]);
  if (!event) return;
  const actor = findCrewMember(crewMembers, actorId);

  const emailMessages = await Promise.all(
    listPlanEmailRecipientIds(event, crewMembers, actorId).flatMap(
      (recipientId) => {
        const recipient = findFriendById(recipientId);
        if (!recipient) return [];
        const { subject, props } = buildPlanEmailContent({
          type,
          event,
          previousEvent,
          actor,
          recipientToken: recipient.token,
          crewMembers,
        });
        const emailElement = createElement(PlanEmail, props);
        return [
          Promise.all([
            render(emailElement),
            render(emailElement, { plainText: true }),
          ]).then(([html, text]) => ({
            to: recipient.email,
            subject,
            html,
            text,
          })),
        ];
      },
    ),
  );
  await sendEmails(emailMessages);
}
