import { z } from "zod";

/** Shared by the contact form (client) and the server action. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s-]*$/, "Please use digits, spaces, +, ( ) or - only.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(5000),
  consent: z.literal(true, { message: "Please agree so we can reply to you." }),
  /** Context for the email: which form and, optionally, which plan/person/post. */
  type: z.enum(["contact", "comment", "team", "service"]).default("contact"),
  context: z.string().max(200).optional(),
  /** Honeypot: real people leave this empty. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
