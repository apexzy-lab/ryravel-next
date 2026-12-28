import { runtimeEnv } from "../../../db/index";
import { clean, jsonError } from "../../lib/enquiries";
import { rateLimit } from "../../lib/rate-limit";
import { verifyTurnstile } from "../../lib/turnstile";

const roles = {
  content: "Content Producer and Distribution Coordinator",
  ops: "Operations and Delivery Coordinator",
  sales: "Sales Development Associate",
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const safeUrl = (value) => { try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) && Boolean(url.hostname); } catch { return false; } };
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);

export async function POST(request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return jsonError("This request origin is not allowed.", 403);
  let payload;
  try { const body = await request.text(); if (body.length > 7000) return jsonError("The application is too large.", 413); payload = JSON.parse(body); } catch { return jsonError("The application could not be read."); }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return jsonError("Invalid application.");
  if (clean(payload.website, 100)) return Response.json({ received: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  const challenge = await verifyTurnstile(request, payload.turnstileToken, "careers_application");
  if (!challenge.success) return jsonError(challenge.error, 422);

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254).toLowerCase();
  const city = clean(payload.city, 140);
  const phone = clean(payload.phone, 60);
  const role = clean(payload.role, 20);
  const work = clean(payload.work, 500);
  const linkedin = clean(payload.linkedin, 500);
  const choice = clean(payload.choice, 1600);
  if (!name || !emailPattern.test(email) || !city || !roles[role] || !safeUrl(work) || (linkedin && !safeUrl(linkedin)) || !choice) return jsonError("Please complete the required fields with valid links and an email address.", 422);
  if (!await rateLimit(request, "careers-apply", 3, 3600)) return jsonError("Too many applications were sent from this connection. Please try again later.", 429);

  const env = runtimeEnv();
  if (!env.ZEPTO_SEND_API_KEY) return jsonError("Applications are temporarily unavailable. Please try again later.", 503);
  const reference = `RC-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  const fields = [["Reference", reference], ["Role", roles[role]], ["Name", name], ["Email", email], ["City and country", city], ["Phone", phone || "Not provided"], ["Work", work], ["LinkedIn or CV", linkedin || "Not provided"], ["Work choice", choice]];
  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = `<h1>Ryravel careers application</h1>${fields.map(([label, value]) => `<p><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value)}</p>`).join("")}`;
  try {
    const response = await fetch(env.TALK_ZEPTO_API_URL || "https://cpaas.zoho.com/v1.1/email", {
      method: "POST",
      headers: { Authorization: `Zoho-enczapikey ${env.ZEPTO_SEND_API_KEY}`, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ from: { address: "curator@ryravel.com", name: "Ryravel Careers" }, to: [{ email_address: { address: env.OPS_ALERT_EMAIL || "support@ryravel.com", name: "Ryravel Team" } }], reply_to: [{ address: email, name }], subject: `Careers application: ${roles[role]} (${reference})`, textbody: text, htmlbody: html }),
      signal: AbortSignal.timeout(8000),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.message !== "OK") throw new Error(`ZeptoMail returned ${response.status}`);
    return Response.json({ received: true, reference }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Careers application delivery failed");
    return jsonError("We could not receive your application just now. Please try again later.", 503);
  }
}
