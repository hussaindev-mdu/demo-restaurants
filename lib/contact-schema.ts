import { z } from "zod";

export const ENQUIRY_TYPES = [
  "Table reservation",
  "Party or bulk order",
  "Catering",
  "Feedback",
  "Other",
] as const;

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. */
export const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;
export const normalisePhone = (v: string) => v.replace(/[\s\-().]/g, "");

/** Shared by the form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is a little long."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .refine((v) => INDIAN_MOBILE.test(normalisePhone(v)), "Enter a valid Indian mobile number, e.g. +91 98765 43210."),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address, or leave it blank."),
  enquiryType: z.enum(ENQUIRY_TYPES, { error: "Please choose an enquiry type." }),
  date: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Enter a valid date."),
  guests: z
    .string()
    .trim()
    .refine((v) => v === "" || (/^\d{1,4}$/.test(v) && Number(v) >= 1), "Enter a number (1 or more)."),
  message: z.string().trim().max(2000, "Please keep your message under 2000 characters."),
  /** Honeypot — hidden from real users. The server silently drops submissions that fill it. */
  company: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

/** Format a phone number as +91 XXXXX XXXXX for the email. */
export const prettyPhone = (v: string) => {
  const digits = normalisePhone(v).replace(/^(\+?91|0)/, "");
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
};
