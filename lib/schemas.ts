import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceType: z.enum(
    [
      "static-guards",
      "mobile-patrol",
      "event-security",
      "fire-watch",
      "private-protection",
      "cctv",
      "other",
    ],
    { error: "Please select a service type" }
  ),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;
