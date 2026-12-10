// Receives the contact form and sends it to the site owner through Resend.
// Runs on Netlify, so the Resend key stays on the server and never reaches the browser.
//
// Settings (Netlify > Site configuration > Environment variables):
//   RESEND_API_KEY  required. From resend.com > API Keys.
//   CONTACT_TO      required. The inbox that receives the messages.
//   CONTACT_FROM    optional. Defaults to Resend's test sender, which can only
//                   deliver to the address your Resend account was opened with.
//                   After verifying a domain in Resend, set it to something like
//                   "Portfolio <hello@yourdomain.com>".

export const config = { path: "/api/contact" };

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

// One line, no control characters: stops header injection through the name field.
const oneLine = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);

export default async (request) => {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });

  // Only accept posts made from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json(403, { error: "Forbidden" });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: "Invalid request" });
  }

  // Bot traps. Answer "ok" so a bot can't tell it was caught.
  if (data.company || Number(data.elapsed) < 3000) return json(200, { ok: true });

  const name = oneLine(data.name, 100);
  const email = oneLine(data.email, 200);
  const message = String(data.message ?? "").trim().slice(0, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { error: "Please fill in your name, a valid email and a message." });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO is not set.");
    return json(500, { error: "The contact form is not set up yet." });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${message}\n\n—\nFrom: ${name} <${email}>\nSent from the portfolio contact form.`,
    }),
  });

  if (!response.ok) {
    console.error("Contact form: Resend refused the email.", response.status, await response.text());
    return json(502, { error: "The message could not be sent." });
  }

  return json(200, { ok: true });
};
