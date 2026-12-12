import { Request, Response } from "express";
import { sendContactMessage } from "../services/ContactService";

const isText = (value: unknown): value is string => typeof value === "string";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContactMessage = async (req: Request, res: Response): Promise<void> => {
  const { user_name, user_lastname, email, message, website } = req.body ?? {};
  if (isText(website) && website.trim()) {
    res.status(200).json({ success: true, message: "Message sent." });
    return;
  }
  if (![user_name, user_lastname, email, message].every(isText)) {
    res.status(400).json({ success: false, message: "Please complete all fields." });
    return;
  }
  const firstName = user_name.trim();
  const lastName = user_lastname.trim();
  const senderEmail = email.trim();
  const content = message.trim();
  if (!firstName || !lastName) {
    res.status(400).json({ success: false, message: "Please enter your first and last name." });
    return;
  }
  if (firstName.length > 100 || lastName.length > 100) {
    res.status(400).json({ success: false, message: "Please keep each name under 100 characters." });
    return;
  }
  if (!emailPattern.test(senderEmail)) {
    res.status(400).json({ success: false, message: "Please enter a valid email address." });
    return;
  }
  if (!content) {
    res.status(400).json({ success: false, message: "Please write a message before sending." });
    return;
  }
  if (content.length > 5000) {
    res.status(400).json({ success: false, message: "Please keep your message under 5,000 characters." });
    return;
  }
  try {
    await sendContactMessage({ firstName, lastName, email: senderEmail, message: content });
    res.status(200).json({ success: true, message: "Your message was sent." });
  } catch (error) {
    console.error("Contact message delivery failed:", error);
    const notConfigured = error instanceof Error && error.message === "Contact email is not configured.";
    res.status(notConfigured ? 503 : 502).json({ success: false, message: notConfigured ? "Contact email is not configured on the server." : "Message delivery failed. Please try again later." });
  }
};
