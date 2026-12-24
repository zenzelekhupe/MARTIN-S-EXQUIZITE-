import { products } from "@/data/products";
import { services } from "@/data/services";

export type EnquiryKind = "quote" | "contact";
export type EnquiryErrors = Partial<Record<string, string>>;

export const serviceOptions = [...services.map((s) => s.name), "Not sure yet"];
export const materialOptions = [...products.map((p) => p.name), "Not sure yet"];

export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
export const MAX_FILES = 6;
/** Vercel rejects request bodies over 4.5 MB, so attachments stay under 4 MB in total. */
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

const limits: Record<string, number> = {
  name: 100,
  company: 120,
  email: 160,
  phone: 30,
  location: 160,
  service: 80,
  material: 80,
  size: 160,
  message: 4000,
};

export const fieldLabels: Record<string, string> = {
  name: "Full name",
  company: "Company",
  email: "Email address",
  phone: "Contact number",
  location: "Project location",
  service: "Service",
  material: "Preferred stone",
  size: "Estimated size",
  message: "Description",
};

export function readFields(form: FormData, kind: EnquiryKind): Record<string, string> {
  const keys = kind === "quote" ? Object.keys(limits) : ["name", "email", "phone", "message"];
  return Object.fromEntries(
    keys.map((key) => {
      const value = form.get(key);
      return [key, typeof value === "string" ? value.trim() : ""];
    }),
  );
}

/** Used by the form in the browser and again by the server. */
export function validateEnquiry(fields: Record<string, string>, kind: EnquiryKind): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value.length > limits[key]) errors[key] = `Keep this under ${limits[key]} characters.`;
  }
  if (!fields.name) errors.name = "Enter your full name.";
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(fields.email)) {
    errors.email = "Enter an email address, like name@example.com.";
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (!/^[\d\s()+-]+$/.test(fields.phone) || digits.length < 9 || digits.length > 15) {
    errors.phone = "Enter a contact number with at least 9 digits.";
  }
  if (!fields.message) {
    errors.message = kind === "quote" ? "Describe what you need made." : "Enter your message.";
  }
  if (kind === "quote") {
    if (!fields.location) errors.location = "Enter the town or suburb of the project.";
    if (!serviceOptions.includes(fields.service)) errors.service = "Choose a service.";
    if (!materialOptions.includes(fields.material)) errors.material = "Choose a stone, or “Not sure yet”.";
  }
  return errors;
}
