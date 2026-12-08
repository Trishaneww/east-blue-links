import type { CSSProperties } from 'react';
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from 'react-email';

import { CALENDAR_END_DATE, CALENDAR_START_DATE } from '@/constants/calendar';
import { RSVP_BUTTON_LABELS, type RsvpStatus } from '@/constants/rsvps';
import { formatDateRange } from '@/lib/formatters';

export interface PlanEmailFriend {
  id: string;
  name: string;
  initial: string;
  avatarUrl: string | null;
  color: string;
}

export interface PlanEmailProps {
  previewText: string;
  heading: string;
  subheading: string;
  summary: string;
  dateLabel: string;
  timeLabel: string;
  previousWhenLabel: string | null;
  location: string | null;
  goingFriends: PlanEmailFriend[];
  goingLabel: string;
  rsvpUrls: Record<RsvpStatus, string>;
  calendarUrl: string;
  headerImageUrl: string;
}

const FONT_STACK = "Inter, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const INK = '#0A2540';
const INK_SECONDARY = '#425466';
const INK_MUTED = '#5E6E85';
const BORDER_COLOR = '#E3E8EE';
const BRAND_COLOR = '#2453E0';
const PAGE_BACKGROUND = '#F6F9FC';

export default function PlanEmail({
  previewText,
  heading,
  subheading,
  summary,
  dateLabel,
  timeLabel,
  previousWhenLabel,
  location,
  goingFriends,
  goingLabel,
  rsvpUrls,
  calendarUrl,
  headerImageUrl,
}: PlanEmailProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={{ margin: 0, padding: '40px 20px', backgroundColor: PAGE_BACKGROUND, fontFamily: FONT_STACK, color: INK }}>
        <Container style={cardStyle}>
          <Img src={headerImageUrl} width="600" height="240" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
          <Section style={{ padding: '24px 56px 44px', textAlign: 'center' }}>
            <Heading as="h1" style={headingStyle}>
              {heading}
            </Heading>
            <Text style={{ margin: '6px 0 0', fontSize: '16px', lineHeight: '24px', color: INK_MUTED }}>{subheading}</Text>
            <Text style={summaryStyle}>{summary}</Text>

            <Row style={{ marginTop: '30px' }}>
              <Column style={{ width: location ? '50%' : '100%', verticalAlign: 'top' }}>
                <DetailLabel>When</DetailLabel>
                <DetailValue>{dateLabel}</DetailValue>
                <DetailNote>{timeLabel}</DetailNote>
                {previousWhenLabel && <DetailNote isStruck>{previousWhenLabel}</DetailNote>}
              </Column>
              {location && (
                <Column style={{ width: '50%', verticalAlign: 'top' }}>
                  <DetailLabel>Where</DetailLabel>
                  <DetailValue>{location}</DetailValue>
                </Column>
              )}
            </Row>

            <Section style={{ marginTop: '26px' }}>
              <table role="presentation" cellPadding={0} cellSpacing={0} style={goingPillStyle}>
                <tbody>
                  <tr>
                    {goingFriends.map((friend, friendIndex) => (
                      <td key={friend.id} style={{ paddingLeft: friendIndex === 0 ? 0 : '2px' }}>
                        <FriendAvatar friend={friend} />
                      </td>
                    ))}
                    <td style={{ paddingLeft: goingFriends.length > 0 ? '10px' : 0, fontSize: '14px', fontWeight: 500, color: INK_SECONDARY }}>
                      {goingLabel}
                    </td>
                  </tr>
                </tbody>
              </table>
            </Section>

            <Section style={{ marginTop: '30px' }}>
              <Button href={rsvpUrls.in} style={primaryButtonStyle}>
                {RSVP_BUTTON_LABELS.in}
              </Button>
              <table role="presentation" cellPadding={0} cellSpacing={0} style={{ margin: '10px auto 0' }}>
                <tbody>
                  <tr>
                    <td style={{ paddingRight: '5px' }}>
                      <Button href={rsvpUrls.maybe} style={secondaryButtonStyle}>
                        {RSVP_BUTTON_LABELS.maybe}
                      </Button>
                    </td>
                    <td style={{ paddingLeft: '5px' }}>
                      <Button href={rsvpUrls.cant} style={secondaryButtonStyle}>
                        {RSVP_BUTTON_LABELS.cant}
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Section>
          </Section>
          <Section style={footerStyle}>
            <Text style={{ margin: 0, fontSize: '12px', lineHeight: '19px', color: INK_MUTED }}>
              East Blue Links · Oakville, {formatDateRange(CALENDAR_START_DATE, CALENDAR_END_DATE)}
              <br />
              These buttons use your personal link, so please don’t forward this email.{' '}
              <Link href={calendarUrl} style={{ color: INK_SECONDARY, textDecoration: 'underline' }}>
                Open the calendar
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

PlanEmail.PreviewProps = {
  previewText: 'Justin added Skating at Town Square on Sun, Dec 20',
  heading: 'You’re invited',
  subheading: 'Justin added a new link',
  summary: 'Skating at Town Square. Bring skates or rent them at the rink, with hot chocolate after.',
  dateLabel: 'Sun, Dec 20',
  timeLabel: '7:00 PM',
  previousWhenLabel: null,
  location: 'Town Square',
  goingFriends: [
    { id: 'justin', name: 'Justin', initial: 'J', avatarUrl: null, color: BRAND_COLOR },
    { id: 'archer', name: 'Archer', initial: 'A', avatarUrl: null, color: '#E0683B' },
  ],
  goingLabel: '2 of 5 going so far',
  rsvpUrls: { in: '#', maybe: '#', cant: '#' },
  calendarUrl: '#',
  headerImageUrl: '/static/plan-header.png',
} satisfies PlanEmailProps;

function FriendAvatar({ friend }: { friend: PlanEmailFriend }) {
  if (friend.avatarUrl)
    return (
      <Img
        src={friend.avatarUrl}
        width="26"
        height="26"
        alt={friend.name}
        style={{ display: 'block', borderRadius: '13px', border: `2px solid ${PAGE_BACKGROUND}` }}
      />
    );
  return (
    <div
      title={friend.name}
      style={{
        width: '26px',
        height: '26px',
        lineHeight: '26px',
        borderRadius: '13px',
        backgroundColor: friend.color,
        color: '#FFFFFF',
        fontSize: '10px',
        fontWeight: 500,
        textAlign: 'center',
      }}
    >
      {friend.initial}
    </div>
  );
}

function DetailLabel({ children }: { children: string }) {
  return <Text style={{ margin: 0, fontSize: '12px', lineHeight: '16px', fontWeight: 500, color: INK_MUTED }}>{children}</Text>;
}

function DetailValue({ children }: { children: string }) {
  return (
    <Text style={{ margin: '8px 0 0', fontSize: '22px', lineHeight: '28px', fontWeight: 500, letterSpacing: '-0.02em', color: INK }}>
      {children}
    </Text>
  );
}

function DetailNote({ children, isStruck = false }: { children: string; isStruck?: boolean }) {
  return (
    <Text
      style={{
        margin: '2px 0 0',
        fontSize: '14px',
        lineHeight: '20px',
        color: isStruck ? INK_MUTED : INK_SECONDARY,
        textDecoration: isStruck ? 'line-through' : 'none',
      }}
    >
      {children}
    </Text>
  );
}

const cardStyle: CSSProperties = {
  maxWidth: '600px',
  margin: '0 auto',
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  overflow: 'hidden',
  border: `1px solid ${BORDER_COLOR}`,
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: '36px',
  lineHeight: '44px',
  fontWeight: 500,
  letterSpacing: '-0.03em',
  color: INK,
};

const summaryStyle: CSSProperties = {
  margin: '22px auto 0',
  maxWidth: '420px',
  fontSize: '17px',
  lineHeight: '27px',
  color: INK_SECONDARY,
};

const goingPillStyle: CSSProperties = {
  margin: '0 auto',
  padding: '6px 14px 6px 6px',
  borderRadius: '999px',
  backgroundColor: PAGE_BACKGROUND,
  border: `1px solid ${BORDER_COLOR}`,
};

const primaryButtonStyle: CSSProperties = {
  display: 'block',
  width: '300px',
  margin: '0 auto',
  padding: '16px 0',
  borderRadius: '12px',
  backgroundColor: BRAND_COLOR,
  color: '#FFFFFF',
  fontSize: '16px',
  fontWeight: 500,
  textAlign: 'center',
  textDecoration: 'none',
};

const secondaryButtonStyle: CSSProperties = {
  display: 'block',
  width: '145px',
  padding: '12px 0',
  borderRadius: '8px',
  border: `1px solid ${BORDER_COLOR}`,
  color: INK,
  fontSize: '15px',
  fontWeight: 500,
  textAlign: 'center',
  textDecoration: 'none',
};

const footerStyle: CSSProperties = {
  padding: '20px 56px 26px',
  borderTop: `1px solid ${BORDER_COLOR}`,
  textAlign: 'center',
};
