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

export const sendContactMessage = async (
  contact: ContactMessage,
): Promise<void> => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Contact email is not configured.");

  const name = formatName(contact);
  const content = createContactEmail(contact);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.RESEND_FROM_EMAIL ||
        "Portfolio Contact <contact@irakarama-leon.dev>",
      to: [getRecipient()],
      reply_to: contact.email,
      subject: `New portfolio message from ${name}`,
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
