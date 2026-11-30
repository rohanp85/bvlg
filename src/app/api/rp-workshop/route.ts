
import { formatFields, sendMail } from "@/lib/forms/send";
import { rateLimited } from "@/lib/forms/limit";
import { validateRp, type RpInput } from "@/lib/forms/validate";

const TO = () =>
  process.env.RP_TO_EMAIL ?? "rpcontact@brahmvarchas.org";

const VACADEMY_API_URL =
  process.env.VACADEMY_LEAD_API_URL ??
  "https://backend-stage.vacademy.io/admin-core-service/open/v1/audience/lead/submit";

const AUDIENCE_ID =
  process.env.VACADEMY_RP_AUDIENCE_ID ??
  "d1e225b5-74bf-40c1-838d-7130951701f9";

const SOURCE_ID =
  process.env.VACADEMY_RP_SOURCE_ID ??
  "d1e225b5-74bf-40c1-838d-7130951701f9";

// RP Workshop Vacademy custom field IDs
const FIELDS = {
  fullName: "1101b298-544c-43d9-bf49-cb38fa5a4a8b",
  email: "f33545f9-b788-406d-bde2-7e03562cd0cf",
  phone: "91412779-0542-407d-aa89-29df78b91fa9",
  institutionType: "b0276708-8c76-4193-be9c-9745bb2434d2",
  institutionName: "06f12349-d641-40f1-9df8-90da525daebe",
  city: "9497c7e9-28fe-4d03-b8df-dbc94ca2dc8c",
  participants: "2d048edf-6865-4122-bc4e-3afd4857375c",
  message: "bdaac1d6-63f9-4968-9426-41febfbd4e6a",
};

function normalizePhone(value: string): string {
  const compact = value.trim().replace(/[()\s-]/g, "");

  if (/^\d{10}$/.test(compact)) {
    return `+91${compact}`;
  }

  if (/^91\d{10}$/.test(compact)) {
    return `+${compact}`;
  }

  if (/^0\d{10}$/.test(compact)) {
    return `+91${compact.slice(1)}`;
  }

  return compact;
}

async function submitVacademyLead(data: {
  contact: string;
  email: string;
  phone: string;
  type: string;
  institution: string;
  city: string;
  participants: string;
  message: string;
}) {
  const payload = {
    audience_id: AUDIENCE_ID,
    source_type: "AUDIENCE_CAMPAIGN",
    source_id: SOURCE_ID,

    custom_field_values: {
      [FIELDS.fullName]: data.contact,
      [FIELDS.email]: data.email,
      [FIELDS.phone]: data.phone,
      [FIELDS.institutionType]: data.type,
      [FIELDS.institutionName]: data.institution,
      [FIELDS.city]: data.city,
      [FIELDS.participants]: data.participants,
      [FIELDS.message]: data.message,
    },

    user_dto: {
      id: "",
      username: data.email,
      email: data.email,
      full_name: data.contact,
      address_line: "",
      city: data.city,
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
 * RP Workshop enquiry → Vacademy Audience Lead + Email.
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
        error:
          "Too many requests. Please try again in a few minutes.",
      },
      { status: 429 }
    );
  }

  const v: RpInput = {
    type: String(body.type ?? ""),
    institution: String(body.institution ?? ""),
    city: String(body.city ?? ""),
    contact: String(body.contact ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    participants: String(body.participants ?? ""),
    message: String(body.message ?? ""),
  };

  // Validate submitted fields
  const errors = validateRp(v);

  if (Object.keys(errors).length) {
    return Response.json({ errors }, { status: 422 });
  }

  const leadData = {
    contact: v.contact.trim(),
    email: v.email.trim(),
    phone: normalizePhone(v.phone),
    type: v.type,
    institution: v.institution.trim(),
    city: v.city.trim(),
    participants: v.participants.trim(),
    message: v.message.trim().slice(0, 4000),
  };

  // 1. Submit lead to Vacademy
  let lead: "saved" | "failed" = "failed";

  try {
    await submitVacademyLead(leadData);
    lead = "saved";
  } catch (error) {
    console.error(
      "[rp-workshop] Vacademy lead submission failed:",
      error
    );
  }

  // 2. Send email notification independently
  let mail: "sent" | "off" | "failed" = "off";

  try {
    const sent = await sendMail({
      to: TO(),
      replyTo: leadData.email,
      subject: `[RP workshop] ${leadData.institution}, ${leadData.city}`
        .replace(/[\r\n]+/g, " ")
        .slice(0, 160),

      text:
        formatFields([
          ["Institution type", leadData.type],
          ["Institution", leadData.institution],
          ["City", leadData.city],
          ["Contact person", leadData.contact],
          ["Email", leadData.email],
          ["Phone", leadData.phone],
          ["Approx. participants", leadData.participants],
          ["Source", "Website RP Workshop Form"],
        ]) +
        (leadData.message
          ? `\n\nMessage:\n${leadData.message}\n`
          : "\n"),
    });

    mail = sent ? "sent" : "off";
  } catch (error) {
    console.error(
      "[rp-workshop] Email notification failed:",
      error
    );
    mail = "failed";
  }

  // Success if at least one destination received the enquiry
  if (lead === "saved" || mail === "sent") {
    return Response.json({
      ok: true,
      lead,
      email: mail,
    });
  }

  return Response.json(
    {
      error: `We couldn't send your workshop query. Please email us at ${TO()}.`,
    },
    { status: 502 }
  );
}
