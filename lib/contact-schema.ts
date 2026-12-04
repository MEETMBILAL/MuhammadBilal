import { z } from "zod";
import { sanitizeText } from "@/lib/security";

export const MAX_BODY_BYTES = 8 * 1024;
export const MIN_FILL_MS = 3000; // faster than a human can type a message
export const MAX_FILL_MS = 24 * 60 * 60 * 1000;

const clean = (multiline = false) => z.string().transform((v) => sanitizeText(v, multiline));

export const contactSchema = z.object({
  name: clean().pipe(z.string().min(2, "Please enter your name.").max(80, "Name is too long.")),
  email: z.string().trim().toLowerCase().max(120, "Email is too long.").pipe(z.email("Please enter a valid email address.")).refine((v) => !/[\r\n,;<>]/.test(v), "Please enter a valid email address."),
  message: clean(true).pipe(z.string().min(10, "Please write at least 10 characters.").max(2000, "Message is too long (max 2000 characters).")),
  website: z.string().max(200).optional().default(""), // honeypot: real people never fill this in
  startedAt: z.number().int().positive(),
  turnstileToken: z.string().max(2048).optional(),
}).strict();

export type ContactInput = z.infer<typeof contactSchema>;
