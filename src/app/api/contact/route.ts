
import { formatFields, sendMail } from "@/lib/forms/send";
import { clientIp, rateLimited } from "@/lib/forms/limit";
import {
  validateContact,
  type ContactInput,
} from "@/lib/forms/validate";

const TO = () =>
  process.env.CONTACT_TO_EMAIL ?? "contactus@brahmvarchas.org";

const VACADEMY_API_URL =
  process.env.VACADEMY_LEAD_API_URL ??
  "https://backend-stage.vacademy.io/admin-core-service/open/v1/audience/lead/submit";

const AUDIENCE_ID =
  process.env.VACADEMY_CONTACT_AUDIENCE_ID ??
  "2f6b7f06-cac4-4e96-a033-87195f4437ad";

const SOURCE_ID =
  process.env.VACADEMY_CONTACT_SOURCE_ID ??
  "2f6b7f06-cac4-4e96-a033-87195f4437ad";

// Vacademy custom field IDs
const FIELDS = {
  fullName: "1101b298-544c-43d9-bf49-cb38fa5a4a8b",
  email: "f33545f9-b788-406d-bde2-7e03562cd0cf",
  phone: "91412779-0542-407d-aa89-29df78b91fa9",
  language: "18315640-f469-433d-a49a-a464f867e717",
  topic: "2533e5d1-4105-4329-bbc2-da7294823c07",
  message: "bdaac1d6-63f9-4968-9426-41febfbd4e6a",
};

function normalizePhone(value: string): string {
  const compact = value.trim().replace(/[()\s-]/g, "");

  // Indian 10-digit number
  if (/^\d{10}$/.test(compact)) {
    return `+91${compact}`;
  }

  // Indian number with country code but without +
  if (/^91\d{10}$/.test(compact)) {
    return `+${compact}`;
  }

  // Indian number beginning with 0
  if (/^0\d{10}$/.test(compact)) {
    return `+91${compact.slice(1)}`;
  }

  return compact;
}

async function submitVacademyLead(data: {
  name: string;
  email: string;
  phone: string;
  language: string;
  topic: string;
  message: string;
}) {
  const payload = {
    audience_id: AUDIENCE_ID,
    source_type: "AUDIENCE_CAMPAIGN",
    source_id: SOURCE_ID,

    custom_field_values: {
      [FIELDS.fullName]: data.name,
      [FIELDS.email]: data.email,
      [FIELDS.phone]: data.phone,
      [FIELDS.language]: data.language,
      [FIELDS.topic]: data.topic,
      [FIELDS.message]: data.message,
    },

    user_dto: {
      id: "",
      username: data.email,
      email: data.email,
      full_name: data.name,
      address_line: "",
      city: "",
      region: "",
      pin_code: "",
      mobile_number: data.phone,
      date_of_birth: null,
      gender: "",
      password: "",
      profile_pic_file_id: "",
      roles: [],
      last_login_time: null,
      root_user: false,
    },
  };

  const response = await fetch(VACADEMY_API_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success !== true) {
    throw new Error(
      result?.error ||
        `Vacademy API failed with status ${response.status}`
    );
  }

  return result;
}

/**
 * Contact page → Vacademy Audience Lead + Email notification.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  // Honeypot protection
  if (typeof body.website === "string" && body.website) {
    return Response.json({ ok: true });
  }

  // Rate limiting
  if (rateLimited(request)) {
    return Response.json(
      {
        error: "Too many messages. Please try again in a few minutes.",
      },
      { status: 429 }
    );
  }

  const v: ContactInput = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    language: String(body.language ?? ""),
    topic: String(body.topic ?? ""),
    message: String(body.message ?? ""),
    consent: body.consent === true,
  };

  // Validate all fields
  const errors = validateContact(v);

  if (Object.keys(errors).length) {
    return Response.json({ errors }, { status: 422 });
  }

  const phone = normalizePhone(v.phone);
  const languageName =
    v.language === "hi"
      ? "Hindi"
      : v.language === "en"
        ? "English"
        : "";

  const leadData = {
    name: v.name.trim(),
    email: v.email.trim(),
    phone,
    language: languageName,
    topic: v.topic,
    message: v.message.trim().slice(0, 4000),
  };

  // 1. Submit lead to Vacademy
  let lead: "saved" | "failed" = "failed";

  try {
    await submitVacademyLead(leadData);
    lead = "saved";
  } catch (error) {
    console.error(
      "[contact] Vacademy lead submission failed:",
      error
    );
  }

  // 2. Send email notification
  let mail: "sent" | "off" | "failed" = "off";

  try {
    const sent = await sendMail({
      to: TO(),
      replyTo: leadData.email,
      subject: `[Website] ${leadData.topic}: ${leadData.name}`
        .replace(/[\r\n]+/g, " ")
        .slice(0, 160),

      text:
        formatFields([
          ["Name", leadData.name],
          ["Email", leadData.email],
          ["Phone", leadData.phone],
          ["Preferred language", languageName],
          ["Topic", leadData.topic],
          [
            "Consent",
            "Agreed to the Privacy Policy and to being contacted",
          ],
          ["Source", "Website Contact Form"],
        ]) +
        `\n\nMessage:\n${leadData.message}\n`,
    });

    mail = sent ? "sent" : "off";
  } catch (error) {
    console.error("[contact] Email notification failed:", error);
    mail = "failed";
  }

  // Success if either Vacademy or email received the enquiry
  if (lead === "saved" || mail === "sent") {
    return Response.json({
      ok: true,
      lead,
      email: mail,
    });
  }

  return Response.json(
    {
      error: `We couldn't submit your message. Please email us at ${TO()}.`,
    },
    { status: 502 }
  );
}
