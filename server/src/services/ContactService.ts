import nodemailer from "nodemailer";
import { createContactEmail } from "./ContactEmailTemplate";

export interface ContactMessage {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const formatName = (contact: ContactMessage): string =>
  `${contact.firstName} ${contact.lastName}`.replace(/[\r\n]/g, " ");

const getRecipient = (): string => {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) throw new Error("Contact email is not configured.");
  return to;
};

interface EmailContent {
  text: string;
  html: string;
}

// HTTP email APIs work on hosts that block outbound SMTP (e.g. Render free).
const sendWithResend = async (
  contact: ContactMessage,
  name: string,
  content: EmailContent,
): Promise<void> => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.RESEND_FROM_EMAIL ||
        "Portfolio Contact <onboarding@resend.dev>",
      to: [getRecipient()],
      reply_to: contact.email,
      subject: `Portfolio message from ${name}`,
      text: content.text,
      html: content.html,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Email API error ${response.status}${detail ? `: ${detail.slice(0, 300)}` : ""}`,
    );
  }
};

const sendWithSmtp = async (
  contact: ContactMessage,
  name: string,
  content: EmailContent,
): Promise<void> => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = getRecipient();
  if (!host || !user || !pass) throw new Error("Contact email is not configured.");

  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  await transport.sendMail({
    from: process.env.CONTACT_FROM_EMAIL || user,
    to,
    replyTo: contact.email,
    subject: `Portfolio message from ${name}`,
    text: content.text,
    html: content.html,
  });
};

export const sendContactMessage = async (
  contact: ContactMessage,
): Promise<void> => {
  const name = formatName(contact);
  const content = createContactEmail(contact);

  if (process.env.RESEND_API_KEY) {
    await sendWithResend(contact, name, content);
    return;
  }

  await sendWithSmtp(contact, name, content);
};
