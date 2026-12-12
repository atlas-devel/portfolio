import { createContactEmail } from "./ContactEmailTemplate";
import { createContactConfirmationEmail } from "./ContactConfirmationTemplate";

export interface ContactMessage {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface EmailPayload {
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
  html: string;
}

const formatName = (contact: ContactMessage): string =>
  `${contact.firstName} ${contact.lastName}`.replace(/[\r\n]/g, " ");

const getRecipient = (): string => {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) throw new Error("Contact email is not configured.");
  return to;
};

const getSender = (): string =>
  process.env.RESEND_FROM_EMAIL ||
  "Portfolio Contact <contact@irakarama-leon.dev>";

const sendEmail = async (
  apiKey: string,
  payload: EmailPayload,
): Promise<void> => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: getSender(), ...payload }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Email API error ${response.status}${detail ? `: ${detail.slice(0, 300)}` : ""}`,
    );
  }
};

export const sendContactMessage = async (
  contact: ContactMessage,
): Promise<void> => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Contact email is not configured.");
  const recipient = getRecipient();

  const name = formatName(contact);
  const content = createContactEmail(contact);

  await sendEmail(apiKey, {
    to: [recipient],
    reply_to: contact.email,
    subject: `New portfolio message from ${name}`,
    text: content.text,
    html: content.html,
  });

  try {
    const confirmation = createContactConfirmationEmail(contact);
    await sendEmail(apiKey, {
      to: [contact.email],
      reply_to: recipient,
      subject: "Your message has been received",
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (error) {
    console.error("Contact confirmation delivery failed:", error);
  }
};
