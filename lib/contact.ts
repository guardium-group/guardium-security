import { site } from "@/lib/site";

export function quoteEmailHref(context: string, body?: string) {
  const subject = encodeURIComponent(`Security quote request - ${context}`);
  const message = body ? `&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}` : "";
  return `mailto:${site.email}?subject=${subject}${message}`;
}
