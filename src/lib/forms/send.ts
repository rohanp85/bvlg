import "server-only";
import nodemailer from "nodemailer";

/**
 * Delivers form submissions by email over SMTP (dev notes: "Form handler → contactus@ /
 * rpcontact@"; the CRM is an open item). Configure SMTP_* in the environment. When SMTP is not
 * configured the caller gets `false` and tells the visitor plainly, instead of pretending it sent.
 */
export function mailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
}

export async function sendMail(opts: { to: string; replyTo: string; subject: string; text: string }): Promise<boolean> {
  if (!mailConfigured()) return false;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? "" } : undefined,
  });
  await transport.sendMail({ from: process.env.SMTP_FROM, ...opts });
  return true;
}

/** One line per field, no HTML (plain-text mail avoids injection into the message body). */
export function formatFields(rows: Array<[string, string | undefined]>): string {
  return rows
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${String(v).replace(/\r/g, "")}`)
    .join("\n");
}
