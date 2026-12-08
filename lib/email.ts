import 'server-only';

import { Resend } from 'resend';

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

/** Sends emails in one batch. Without RESEND_API_KEY and EMAIL_FROM, as in local runs, it skips sending and says so. */
export async function sendEmails(emailMessages: EmailMessage[]) {
  if (emailMessages.length === 0) return;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.info(`Skipped ${emailMessages.length} email(s): RESEND_API_KEY or EMAIL_FROM isn't set`);
    return;
  }

  const { error } = await new Resend(apiKey).batch.send(
    emailMessages.map((emailMessage) => ({ from, ...emailMessage })),
  );
  if (error) console.error(`Couldn't send ${emailMessages.length} email(s): ${error.message}`);
}
