"use client";

import { PaperclipIcon, WhatsappLogoIcon, XIcon } from "@phosphor-icons/react";
import { type ChangeEvent, type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/data/site";
import {
  ACCEPTED_TYPES,
  type EnquiryErrors,
  type EnquiryKind,
  fieldLabels,
  materialOptions,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  readFields,
  serviceOptions,
  validateEnquiry,
} from "@/lib/enquiry";
import { shrinkImage } from "@/lib/shrink-image";
import styles from "./EnquiryForm.module.css";

type Props = {
  kind: EnquiryKind;
  /** False while no mailbox is configured. The form says so and cannot be sent. */
  enabled: boolean;
  defaults?: { service?: string; material?: string; message?: string };
};

type Status = { state: "idle" | "sending" | "sent" } | { state: "failed"; message: string };

const failureMessages: Record<string, string> = {
  not_configured: "Your enquiry was not sent, because online enquiries are not available at the moment.",
  too_large: "Your enquiry was not sent. The attachments are too large. Remove one or two and send again.",
  rate_limited: "Your enquiry was not sent, because several were sent in a short time. Wait ten minutes and try again.",
  delivery_failed: "Your enquiry was not sent, because our mail service did not accept it.",
};

const formatSize = (bytes: number) =>
  bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export function EnquiryForm({ kind, enabled, defaults = {} }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [preparing, setPreparing] = useState(false);

  useEffect(() => {
    if (status.state === "sent" || status.state === "failed") result.current?.focus();
  }, [status]);

  const showErrors = (next: EnquiryErrors) => {
    setErrors(next);
    const first = Object.keys(next)[0];
    form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const addFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const picked = Array.from(input.files ?? []);
    input.value = "";
    if (!picked.length) return;
    let problem = "";
    if (picked.some((file) => !ACCEPTED_TYPES.includes(file.type))) problem = "Attach JPG, PNG, WebP or PDF files only.";
    setPreparing(true);
    const ready = await Promise.all(picked.filter((file) => ACCEPTED_TYPES.includes(file.type)).map(shrinkImage));
    setPreparing(false);
    const next = [...files];
    for (const file of ready) {
      if (next.length >= MAX_FILES) {
        problem = `You can attach up to ${MAX_FILES} files.`;
      } else if (next.reduce((sum, f) => sum + f.size, file.size) > MAX_TOTAL_BYTES) {
        problem = `“${file.name}” was not added. Attachments can be ${formatSize(MAX_TOTAL_BYTES)} in total.`;
      } else {
        next.push(file);
      }
    }
    setFiles(next);
    setErrors((current) => ({ ...current, files: problem || undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validateEnquiry(readFields(data, kind), kind);
    if (Object.keys(found).length) {
      setStatus({ state: "idle" });
      showErrors(found);
      return;
    }
    setErrors({});
    data.delete("files");
    for (const file of files) data.append("files", file);
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/enquiry", { method: "POST", body: data });
      const body = await response.json().catch(() => ({}));
      if (response.ok && body.ok === true) {
        setFiles([]);
        setStatus({ state: "sent" });
      } else if (body.code === "validation") {
        setStatus({ state: "idle" });
        showErrors(body.errors);
      } else {
        const code = response.status === 413 ? "too_large" : body.code;
        setStatus({ state: "failed", message: failureMessages[code] ?? "Your enquiry was not sent. Please try again." });
      }
    } catch {
      setStatus({ state: "failed", message: "Your enquiry was not sent. Check your internet connection and try again." });
    }
  };

  const openWhatsApp = () => {
    if (!form.current) return;
    const lines = Object.entries(readFields(new FormData(form.current), kind))
      .filter(([, value]) => value)
      .map(([key, value]) => `${fieldLabels[key]}: ${value}`);
    const link = whatsappLink(["Hello, I would like to enquire about stone for a project.", ...lines].join("\n"));
    window.open(link, "_blank", "noopener");
  };

  const phoneLink = <a href={site.phones[0].href}>{site.phones[0].label}</a>;

  if (status.state === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className={styles.sent}>
        <h2>{kind === "quote" ? "Your quote request has been sent." : "Your message has been sent."}</h2>
        <p>It has gone to {site.name}. If it is urgent, call {phoneLink}.</p>
        <button type="button" className="btn" data-variant="outline" onClick={() => setStatus({ state: "idle" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name: string, control: (props: Record<string, unknown>) => ReactNode, optional = false, hint?: string) => {
    const id = `${kind}-${name}`;
    const described = [hint && `${id}-hint`, errors[name] && `${id}-error`].filter(Boolean).join(" ");
    return (
      <div className={styles.field} data-wide={name === "message" || name === "files"}>
        <label htmlFor={id}>
          {labels[name]}
          {optional && <span className={styles.optional}> (optional)</span>}
        </label>
        {hint && (
          <p id={`${id}-hint`} className={styles.hint}>
            {hint}
          </p>
        )}
        {control({
          id,
          name,
          required: !optional,
          "aria-invalid": errors[name] ? true : undefined,
          "aria-describedby": described || undefined,
        })}
        {errors[name] && (
          <p id={`${id}-error`} className={styles.error}>
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  const labels: Record<string, string> = {
    ...fieldLabels,
    company: "Company name",
    service: "Type of service required",
    material: "Preferred stone material",
    size: "Estimated project size",
    message: kind === "quote" ? "Project description" : "Your message",
    files: "Project photographs or drawings",
  };

  const choice = (options: string[], value?: string) =>
    function Choice(props: Record<string, unknown>) {
      return (
        <select {...props} defaultValue={value && options.includes(value) ? value : ""}>
          <option value="" disabled>
            Choose one
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      );
    };

  return (
    <form ref={form} className={styles.form} onSubmit={submit} noValidate aria-label={kind === "quote" ? "Quotation request" : "Contact"}>
      {!enabled && (
        <p className={styles.notice} data-wide>
          <strong>This form cannot be emailed yet.</strong> Fill it in and choose Send on WhatsApp, or call {phoneLink}.
          {kind === "quote" && " Add your photographs in the WhatsApp chat."}
        </p>
      )}
      <input type="hidden" name="kind" value={kind} />
      <div className={styles.trap} aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {field("name", (props) => <input {...props} type="text" autoComplete="name" />)}
      {kind === "quote" && field("company", (props) => <input {...props} type="text" autoComplete="organization" />, true)}
      {field("email", (props) => <input {...props} type="email" autoComplete="email" />)}
      {field("phone", (props) => <input {...props} type="tel" autoComplete="tel" />)}
      {kind === "quote" && (
        <>
          {field("location", (props) => <input {...props} type="text" />, false, "Town or suburb")}
          {field("size", (props) => <input {...props} type="text" />, true, "For example, 6 metres of worktop and an island")}
          {field("service", choice(serviceOptions, defaults.service))}
          {field("material", choice(materialOptions, defaults.material))}
        </>
      )}
      {field("message", (props) => <textarea {...props} rows={6} defaultValue={defaults.message} />)}
      {kind === "quote" &&
        field(
          "files",
          (props) => (
            <>
              <div className={styles.upload}>
                <PaperclipIcon size={22} aria-hidden />
                <span aria-hidden="true">{preparing ? "Preparing files" : "Choose files"}</span>
                <input {...props} type="file" multiple accept={ACCEPTED_TYPES.join(",")} onChange={addFiles} />
              </div>
              {files.length > 0 && (
                <ul className={styles.files}>
                  {files.map((file, index) => (
                    <li key={`${file.name}-${index}`}>
                      <span>{file.name}</span>
                      <span>{formatSize(file.size)}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => setFiles(files.filter((_, i) => i !== index))}
                      >
                        <XIcon size={18} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ),
          true,
          `JPG, PNG, WebP or PDF. Up to ${MAX_FILES} files, ${formatSize(MAX_TOTAL_BYTES)} in total. Large photographs are made smaller for you.`,
        )}

      <div className={styles.submit} data-wide>
        {status.state === "failed" && (
          <div ref={result} tabIndex={-1} role="alert" className={styles.failed}>
            {status.message} What you typed is still here. You can also call {phoneLink}.
          </div>
        )}
        <div className="actions">
          <button type="submit" className="btn" disabled={!enabled || preparing || status.state === "sending"}>
            {status.state === "sending" ? "Sending" : kind === "quote" ? "Send quote request" : "Send message"}
          </button>
          <button type="button" className="btn" data-variant={enabled ? "outline" : undefined} onClick={openWhatsApp}>
            <WhatsappLogoIcon size={22} aria-hidden /> {enabled ? "Send on WhatsApp instead" : "Send on WhatsApp"}
          </button>
        </div>
        {enabled && (
          <p className={styles.hint}>
            Your details{kind === "quote" ? " and files" : ""} are emailed to {site.name} so that we can reply to you.
          </p>
        )}
      </div>
    </form>
  );
}
