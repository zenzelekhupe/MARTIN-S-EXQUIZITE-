import { expect, type Page, test } from "@playwright/test";
import { SMTPServer } from "smtp-server";

let server: SMTPServer;
let inbox: string[] = [];
let accept = true;

test.describe.configure({ mode: "serial" });

test.beforeAll(async () => {
  server = new SMTPServer({
    allowInsecureAuth: true,
    hideSTARTTLS: true,
    onAuth: (_auth, _session, done) => (accept ? done(null, { user: "site" }) : done(new Error("Refused"))),
    onData: (stream, _session, done) => {
      let raw = "";
      stream.on("data", (chunk) => (raw += chunk));
      stream.on("end", () => {
        inbox.push(raw);
        done();
      });
    },
  });
  await new Promise<void>((resolve) => server.listen(2525, "127.0.0.1", resolve));
});

test.afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));
test.beforeEach(async ({ page }, info) => {
  inbox = [];
  accept = true;
  // A different address for each test, so the limit on repeat enquiries does not mix them up.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.0.${info.retry}.${info.line % 250}` });
});

async function fillQuote(page: Page) {
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email address").fill("person@example.test");
  await page.getByLabel("Contact number").fill("012 345 6789");
  await page.getByLabel("Project location").fill("Vereeniging");
  await page.getByLabel("Type of service required").selectOption("Kitchen islands");
  await page.getByLabel("Preferred stone material").selectOption("Marble");
  await page.getByLabel("Project description").fill("An island with a waterfall end.");
}
const send = (page: Page) => page.getByRole("button", { name: "Send quote request" }).click();

test("an empty quote form explains each missing field and focuses the first", async ({ page }) => {
  await page.goto("/quote");
  await send(page);
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Choose a service.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();
  expect(inbox).toHaveLength(0);
});

test("a quote request with attachments reaches the mailbox", async ({ page }) => {
  await page.goto("/quote");
  await fillQuote(page);
  // A large, noisy picture stands in for a phone photograph and has to be made smaller first.
  const png = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 2400;
    const context = canvas.getContext("2d")!;
    const pixels = context.createImageData(2400, 2400);
    for (let i = 0; i < pixels.data.length; i++) pixels.data[i] = i % 4 === 3 ? 255 : 128 + Math.random() * 60;
    context.putImageData(pixels, 0, 0);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  const picture = Buffer.from(png, "base64");
  expect(picture.length).toBeGreaterThan(5 * 1024 * 1024);
  await page.locator("input[type=file]").setInputFiles([
    { name: "kitchen.png", mimeType: "image/png", buffer: picture },
    { name: "plan.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") },
  ]);
  await expect(page.getByText("kitchen.jpg")).toBeVisible({ timeout: 20_000 });
  await send(page);
  await expect(page.getByRole("heading", { name: "Your quote request has been sent." })).toBeVisible();
  expect(inbox).toHaveLength(1);
  expect(inbox[0]).toContain("Subject: Quote request: Kitchen islands, Test Person");
  expect(inbox[0]).toMatch(/Reply-To: .*person@example\.test/);
  expect(inbox[0]).toContain("1-kitchen.jpg");
  expect(inbox[0]).toContain("2-plan.pdf");
});

test("when the mail server refuses, the visitor is told and keeps their text", async ({ page }) => {
  accept = false;
  await page.goto("/quote");
  await fillQuote(page);
  await send(page);
  await expect(page.locator("form").getByRole("alert")).toContainText("was not sent");
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person");
  expect(inbox).toHaveLength(0);
});

test("the contact form reaches the mailbox", async ({ page }) => {
  await page.goto("/contact");
  // The page is prerendered without a mailbox, so this checks the endpoint it posts to.
  const response = await page.request.post("/api/enquiry", {
    multipart: { kind: "contact", name: "Test Person", email: "person@example.test", phone: "0123456789", message: "Hello" },
  });
  expect(response.status()).toBe(200);
  expect(inbox).toHaveLength(1);
});

test("the server rejects disguised files, automated senders, other sites and repeats", async ({ request }) => {
  const fields = {
    kind: "quote", name: "Test Person", email: "person@example.test", phone: "0123456789",
    location: "Vereeniging", service: "Plaques", material: "Marble", message: "Hello",
  };
  const headers = { "x-forwarded-for": "10.9.9.9" };
  const post = (multipart: Record<string, string | { name: string; mimeType: string; buffer: Buffer }>, extra = {}) =>
    request.post("/api/enquiry", { multipart, headers: { ...headers, ...extra } });

  const disguised = await post({ ...fields, files: { name: "photo.jpg", mimeType: "image/jpeg", buffer: Buffer.from("<script>") } });
  expect(disguised.status()).toBe(400);
  expect((await disguised.json()).errors.files).toBeTruthy();
  expect((await post({ ...fields, website: "spam" })).status()).toBe(400);
  expect((await post({ ...fields, email: "a@b.co, c@d.co" })).status()).toBe(400);
  expect((await post(fields, { origin: "https://elsewhere.example" })).status()).toBe(403);
  expect(inbox).toHaveLength(0);

  for (let i = 0; i < 5; i++) expect((await post(fields)).status()).toBe(200);
  expect((await post(fields)).status()).toBe(429);
});

test("without a mailbox the forms say so and nothing can be sent", async ({ page, request }) => {
  for (const path of ["/quote", "/contact"]) {
    await page.goto(`http://localhost:3102${path}`);
    await expect(page.getByText("Online enquiries are not switched on yet.")).toBeVisible();
    await expect(page.locator("form button[type=submit]")).toBeDisabled();
  }
  const response = await request.post("http://localhost:3102/api/enquiry", { multipart: { name: "x" } });
  expect(response.status()).toBe(503);
  expect(inbox).toHaveLength(0);
});
