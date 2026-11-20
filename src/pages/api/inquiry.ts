import type { APIRoute } from "astro";
import {
  RESEND_API_KEY,
  INQUIRY_TO_EMAIL,
  INQUIRY_FROM_EMAIL,
} from "astro:env/server";
import { Resend } from "resend";

export const prerender = false;

// Testing inbox. For production, change this to daneavaughnbounty@gmail.com
// or set the INQUIRY_TO_EMAIL environment variable.
const DEFAULT_RECIPIENT = "daneavaughnbounty@gmail.com";
const DEFAULT_FROM = "Cajun Gypsy <dane.shop@industriebr.com>";

type InquiryItem = {
  title?: unknown;
  color?: unknown;
  quantity?: unknown;
  image?: unknown;
};

type InquiryBody = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
  items?: InquiryItem[];
};

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const asText = (value: unknown, maxLength = 2000) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

// Accept local product images or remote images from daneavaughn.com
const asImagePath = (value: unknown) => {
  const path = asText(value, 500);
  // Allow local paths starting with /photos/
  if (path.startsWith("/photos/") && !path.includes("..")) return path;
  // Allow remote URLs from daneavaughn.com domain
  if (path.startsWith("https://cajun-gypsy-v2.vercel.app/") || path.startsWith("https://cajun-gypsy-v2.vercel.app/")) return path;
  return "";
};

const getOrigin = (request: Request, url: URL) => {
  const host = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    .trim();
  const proto = (
    request.headers.get("x-forwarded-proto") ||
    url.protocol.replace(":", "")
  )
    .split(",")[0]
    .trim();
  return host ? `${proto}://${host}` : url.origin;
};

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const POST: APIRoute = async ({ request, url }) => {
  let body: InquiryBody;

  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = asText(body.name, 120);
  const phone = asText(body.phone, 40);
  const email = asText(body.email, 200);
  const message = asText(body.message, 4000);
  const items = Array.isArray(body.items)
    ? body.items
        .map((item) => ({
          title: asText(item?.title, 200),
          color: asText(item?.color, 80),
          quantity: Math.min(Math.max(Number(item?.quantity) || 1, 1), 99),
          image: asImagePath(item?.image),
        }))
        .filter((item) => item.title)
    : [];

  if (!name || !phone || !email) {
    return Response.json(
      { ok: false, error: "Name, phone and e-mail are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid e-mail address." },
      { status: 400 }
    );
  }

  if (items.length === 0) {
    return Response.json(
      { ok: false, error: "Your inquiry has no items." },
      { status: 400 }
    );
  }

  const apiKey = RESEND_API_KEY;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return Response.json(
      { ok: false, error: "E-mail service is not configured yet." },
      { status: 500 }
    );
  }

  // While testing, inquiries go to the test inbox. Set INQUIRY_TO_EMAIL to
  // override it, or change DEFAULT_RECIPIENT when the site goes live.
  const to = INQUIRY_TO_EMAIL || DEFAULT_RECIPIENT;
  const from = INQUIRY_FROM_EMAIL || DEFAULT_FROM;
  const origin = getOrigin(request, url);
  const toImageUrl = (path: string) => (path ? `${origin}${path}` : "");

  const itemRows = items
    .map((item) => {
      const imageUrl = toImageUrl(item.image);
      return `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;width:88px;">
            ${
              imageUrl
                ? `<a href="${escapeHtml(imageUrl)}" target="_blank" rel="noopener noreferrer">
                    <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(item.title)}" width="72" height="72" style="display:block;width:72px;height:72px;object-fit:contain;border:1px solid #e5e5e5;background:#f7f7f7;" />
                  </a>`
                : ""
            }
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:Arial,sans-serif;font-size:14px;color:#111;">
            ${escapeHtml(item.title)}
            ${item.color ? `<span style="color:#777;"> — ${escapeHtml(item.color)}</span>` : ""}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e5e5;font-family:Arial,sans-serif;font-size:14px;color:#111;text-align:center;">
            ${item.quantity}
          </td>
        </tr>`;
    })
    .join("");

  const html = `
    <div style="max-width:640px;margin:0 auto;padding:32px 24px;background:#ffffff;">
      <h1 style="margin:0 0 24px;font-family:Arial,sans-serif;font-size:22px;letter-spacing:0.02em;text-transform:uppercase;color:#111;">
        New inquiry
      </h1>

      <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        <thead>
          <tr>
            <th style="text-align:left;padding:0 12px 10px;border-bottom:2px solid #111;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#555;">Image</th>
            <th style="text-align:left;padding:0 12px 10px;border-bottom:2px solid #111;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#555;">Item</th>
            <th style="text-align:center;padding:0 12px 10px;border-bottom:2px solid #111;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#555;">Qty</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>

      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;font-family:Arial,sans-serif;font-size:14px;color:#111;">
        <tr>
          <td style="padding:6px 0;color:#777;width:90px;">Name</td>
          <td style="padding:6px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#777;">Phone</td>
          <td style="padding:6px 0;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#777;">E-mail</td>
          <td style="padding:6px 0;">${escapeHtml(email)}</td>
        </tr>
      </table>

      ${
        message
          ? `<div style="border-top:1px solid #e5e5e5;padding-top:20px;">
              <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#777;">Message</p>
              <p style="margin:0;white-space:pre-wrap;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#111;">${escapeHtml(message)}</p>
            </div>`
          : ""
      }
    </div>
  `;

  const text = [
    "New inquiry",
    "",
    ...items.map((item) => {
      const imageUrl = toImageUrl(item.image);
      return `- ${item.title}${item.color ? ` (${item.color})` : ""} x${item.quantity}${
        imageUrl ? `\n  ${imageUrl}` : ""
      }`;
    }),
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `E-mail: ${email}`,
    ...(message ? ["", "Message:", message] : []),
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New inquiry from ${name}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json(
        { ok: false, error: "The inquiry could not be sent. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Inquiry request failed:", error);
    return Response.json(
      { ok: false, error: "The inquiry could not be sent. Please try again." },
      { status: 500 }
    );
  }
};
