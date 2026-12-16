import { BUSINESS_MODES } from "@/data/productData";

const ALLOWED_KEYS = [
  "name",
  "businessName",
  "email",
  "phone",
  "country",
  "businessMode",
  "terminals",
  "os",
  "wantsMobileApp",
] as const;

const OS_VALUES = ["macos", "windows", "both"];
const TERMINAL_VALUES = ["1", "2-3", "4-10", "10+"];
const MODE_IDS = [...BUSINESS_MODES.map((m) => m.id), "custom"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface TrialPayload {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  businessMode: string;
  terminals: string;
  os: string;
  wantsMobileApp: boolean;
}

export function validateTrialPayload(input: unknown): { ok: true; data: TrialPayload } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: { form: "Invalid request body." } };
  }
  const body = input as Record<string, unknown>;
  const unknownKeys = Object.keys(body).filter((k) => !(ALLOWED_KEYS as readonly string[]).includes(k));
  if (unknownKeys.length) errors.form = `Unexpected fields: ${unknownKeys.join(", ")}`;

  const str = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");
  const data: TrialPayload = {
    name: str("name", 120),
    businessName: str("businessName", 160),
    email: str("email", 254).toLowerCase(),
    phone: str("phone", 40),
    country: str("country", 80),
    businessMode: str("businessMode", 40),
    terminals: str("terminals", 10),
    os: str("os", 10),
    wantsMobileApp: body.wantsMobileApp === true,
  };

  if (data.name.length < 2) errors.name = "Please enter your full name.";
  if (data.businessName.length < 2) errors.businessName = "Please enter your business name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !/^[+\d][\d\s()-]{5,}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.country.length < 2) errors.country = "Please enter your country.";
  if (!MODE_IDS.includes(data.businessMode)) errors.businessMode = "Please choose a business type.";
  if (!TERMINAL_VALUES.includes(data.terminals)) errors.terminals = "Please choose how many terminals you run.";
  if (!OS_VALUES.includes(data.os)) errors.os = "Please choose your operating system.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

