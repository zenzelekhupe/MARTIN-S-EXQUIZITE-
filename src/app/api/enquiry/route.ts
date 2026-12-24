import { NextResponse } from "next/server";
import {
  type EnquiryKind,
  fieldLabels,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  readFields,
  validateEnquiry,
} from "@/lib/enquiry";
import { canDeliverEnquiries, sendEnquiry } from "@/lib/mail";

export const runtime = "nodejs";
export const maxDuration = 40;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
/** Best effort: each server instance keeps its own count. */
const recent = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

/** Trusts the file's contents, not the name or type the browser sent. */
function sniffType(bytes: Buffer): { type: string; extension: string } | null {
  if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { type: "image/jpeg", extension: "jpg" };
  if (bytes.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return { type: "image/png", extension: "png" };
  if (bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") return { type: "image/webp", extension: "webp" };
  if (bytes.toString("latin1", 0, 5) === "%PDF-") return { type: "application/pdf", extension: "pdf" };
  return null;
}

const fail = (status: number, code: string, extra: object = {}) =>
  NextResponse.json({ ok: false, code, ...extra }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return fail(403, "forbidden");
  if (!canDeliverEnquiries()) return fail(503, "not_configured");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_TOTAL_BYTES + 200_000) return fail(413, "too_large");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "invalid");
  }

  // Hidden field that people never see. Only automated senders fill it in.
  if (form.get("website")) return fail(400, "invalid");

  const kind: EnquiryKind = form.get("kind") === "contact" ? "contact" : "quote";
  const fields = readFields(form, kind);
  const errors = validateEnquiry(fields, kind);

  const files = kind === "quote" ? form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0) : [];
  if (files.length > MAX_FILES) errors.files = `Attach up to ${MAX_FILES} files.`;
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) return fail(413, "too_large");

  const attachments = [];
  if (!errors.files) {
    for (const [index, file] of files.entries()) {
      const content = Buffer.from(await file.arrayBuffer());
      const sniffed = sniffType(content);
      if (!sniffed) {
        errors.files = "Attach JPG, PNG, WebP or PDF files only.";
        break;
      }
      const base = file.name.replace(/\.[^.]*$/, "").replace(/[^\w -]/g, "").slice(0, 60) || "file";
      attachments.push({ filename: `${index + 1}-${base}.${sniffed.extension}`, content, contentType: sniffed.type });
    }
  }
  if (Object.keys(errors).length) return fail(400, "validation", { errors });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail(429, "rate_limited");

  const oneLine = (value: string) => value.replace(/\s+/g, " ");
  const text = Object.entries(fields)
    .map(([key, value]) => `${fieldLabels[key]}: ${value || "Not given"}`)
    .concat(kind === "quote" ? [`Attachments: ${attachments.length}`] : [])
    .join("\n\n");

  try {
    await sendEnquiry({
      subject: oneLine(
        kind === "quote" ? `Quote request: ${fields.service}, ${fields.name}` : `Website message from ${fields.name}`,
      ),
      text,
      replyTo: { name: oneLine(fields.name), address: fields.email },
      attachments,
    });
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : "unknown error");
    return fail(502, "delivery_failed");
  }
  return NextResponse.json({ ok: true });
}
