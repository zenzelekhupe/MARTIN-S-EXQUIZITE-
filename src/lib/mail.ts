import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/site";

type Attachment = { filename: string; content: Buffer; contentType: string };

function mailConfig() {
  const { ENQUIRY_TO_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return {
    to: ENQUIRY_TO_EMAIL || site.email,
    from: SMTP_FROM || SMTP_USER,
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  };
}

/** False until the company's mailbox is configured. The forms use this to avoid promising delivery. */
export function canDeliverEnquiries(): boolean {
  return mailConfig() !== null;
}

export async function sendEnquiry(mail: {
  subject: string;
  text: string;
  replyTo: { name: string; address: string };
  attachments: Attachment[];
}): Promise<void> {
  const config = mailConfig();
  if (!config) throw new Error("Enquiry mailbox is not configured");
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    // Never send the password or an enquiry over an unencrypted connection to a remote server.
    requireTLS: config.port !== 465 && config.host !== "127.0.0.1",
    auth: config.auth,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const result = await transport.sendMail({
    to: config.to,
    from: { name: "Website enquiries", address: config.from },
    ...mail,
  });
  if (!result.accepted.length) throw new Error("The mail server did not accept the enquiry");
}
