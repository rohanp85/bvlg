/** Contact + RP workshop form rules, shared by the browser (inline validation) and the API routes. */
export const CONTACT_TOPICS = [
  "Courses & enrolment",
  "Payments & refunds",
  "Workshops for institutions",
  "Technical help",
  "Something else",
] as const;

export const INSTITUTION_TYPES = ["School", "College / University", "Corporate"] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

export type Errors<K extends string> = Partial<Record<K, string>>;

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  language: string;
  topic: string;
  message: string;
  consent: boolean;
}

export type ContactField = keyof ContactInput;

export function validateContactField(field: ContactField, v: ContactInput): string | undefined {
  switch (field) {
    case "name":
      return v.name.trim().length < 2 ? "Please enter your name." : v.name.length > 120 ? "Please shorten your name." : undefined;
    case "email":
      return !EMAIL.test(v.email.trim()) || v.email.length > 254 ? "Please enter a valid email address." : undefined;
case "phone": {
  const phone = v.phone.trim();

  return !phone || phone === "+91" || !PHONE.test(phone)
    ? "Please enter a valid phone number."
    : undefined;
}
    case "language":
      return v.language && !["en", "hi"].includes(v.language) ? "Please choose English or Hindi." : undefined;
    case "topic":
      return !(CONTACT_TOPICS as readonly string[]).includes(v.topic) ? "Please choose what this is about." : undefined;
    case "message":
      return v.message.trim().length < 10
        ? "Please write a little more (at least 10 characters)."
        : v.message.length > 4000
          ? "Please keep your message under 4,000 characters."
          : undefined;
    case "consent":
      return v.consent ? undefined : "Please agree so that we can reply to you.";
  }
}

export function validateContact(v: ContactInput): Errors<ContactField> {
  const out: Errors<ContactField> = {};
  for (const f of ["name", "email", "phone", "language", "topic", "message", "consent"] as ContactField[]) {
    const e = validateContactField(f, v);
    if (e) out[f] = e;
  }
  return out;
}

export interface RpInput {
  type: string;
  institution: string;
  city: string;
  contact: string;
  email: string;
  phone: string;
  participants: string;
  message: string;
}

export type RpField = keyof RpInput;

export function validateRpField(field: RpField, v: RpInput): string | undefined {
  switch (field) {
    case "type":
      return !(INSTITUTION_TYPES as readonly string[]).includes(v.type) ? "Please choose the institution type." : undefined;
    case "institution":
      return v.institution.trim().length < 2 ? "Please enter the institution's name." : undefined;
    case "city":
      return v.city.trim().length < 2 ? "Please enter the city." : undefined;
    case "contact":
      return v.contact.trim().length < 2 ? "Please enter the contact person's name." : undefined;
    case "email":
      return !EMAIL.test(v.email.trim()) || v.email.length > 254 ? "Please enter a valid email address." : undefined;
    case "phone":
      return v.phone.trim() && v.phone.trim() !== "+91" && !PHONE.test(v.phone.trim())
        ? "Please enter a valid phone number, or leave it empty."
        : undefined;
    case "participants":
      return v.participants.trim() && !/^\d{1,6}$/.test(v.participants.trim())
        ? "Please enter a number, e.g. 40."
        : undefined;
    case "message":
      return v.message.length > 4000 ? "Please keep your message under 4,000 characters." : undefined;
  }
}

export function validateRp(v: RpInput): Errors<RpField> {
  const out: Errors<RpField> = {};
  for (const f of ["type", "institution", "city", "contact", "email", "phone", "participants", "message"] as RpField[]) {
    const e = validateRpField(f, v);
    if (e) out[f] = e;
  }
  return out;
}
