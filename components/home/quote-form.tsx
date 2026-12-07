"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas";
import { useQuote } from "@/components/home/quote-context";
import { FLOAT_CARD } from "@/components/home/ui";
import { quoteEmailHref } from "@/lib/contact";
import { site } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const serviceOptions: { value: QuoteFormValues["serviceType"]; label: string }[] = [
  { value: "static-guards", label: "Static Guards" },
  { value: "mobile-patrol", label: "Mobile Vehicle Patrols" },
  { value: "event-security", label: "Event Security" },
  { value: "fire-watch", label: "Fire / Flood / Gas Watches" },
  { value: "private-protection", label: "Private Protection" },
  { value: "cctv", label: "CCTV & Access Control" },
  { value: "other", label: "Other / Not Sure" },
];

const FIELD = "min-h-12 rounded-lg border-gray-200 bg-white text-base focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-0";
const LABEL_CLS = "text-sm font-semibold text-night";

export function QuoteForm() {
  const { preset } = useQuote();
  const [draftHref, setDraftHref] = useState<string | null>(null);
  const lastTemplate = useRef("");

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: { name: "", email: "", phone: "", company: "", serviceType: undefined, message: "" },
  });

  // Apply a preset from the picker or a "Quote ..." link. The message template only replaces
  // an empty message or a previous template, so anything the visitor typed is kept.
  useEffect(() => {
    if (!preset) return;
    setDraftHref(null);
    form.setValue("serviceType", preset.serviceType, { shouldDirty: true });
    const current = form.getValues("message").trim();
    if (current === "" || current === lastTemplate.current.trim()) {
      form.setValue("message", preset.message, { shouldDirty: true });
      lastTemplate.current = preset.message;
    }
  }, [preset, form]);

  function onSubmit(values: QuoteFormValues) {
    const service = serviceOptions.find(({ value }) => value === values.serviceType)?.label ?? "General enquiry";
    const lines = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.company && `Company: ${values.company}`,
      `Service: ${service}`,
    ].filter(Boolean);

    const href = quoteEmailHref(service, `${lines.join("\n")}\n\n${values.message}`);
    setDraftHref(href);
    window.location.href = href;
  }

  return (
    <div className={cn(FLOAT_CARD, "p-6 sm:p-10")}>
      {preset && (
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          Quote for: {preset.label}
        </p>
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={LABEL_CLS}>Full name <span aria-hidden="true" className="text-primary">*</span></FormLabel>
                  <FormControl>
                    <Input required autoComplete="name" placeholder="Jane Smith" className={FIELD} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={LABEL_CLS}>Email <span aria-hidden="true" className="text-primary">*</span></FormLabel>
                  <FormControl>
                    <Input required type="email" autoComplete="email" placeholder="jane@company.com" className={FIELD} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={LABEL_CLS}>Phone <span className="font-normal text-gray-500">(optional)</span></FormLabel>
                  <FormControl>
                    <Input type="tel" autoComplete="tel" placeholder="(780) 000-0000" className={FIELD} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={LABEL_CLS}>Company <span className="font-normal text-gray-500">(optional)</span></FormLabel>
                  <FormControl>
                    <Input autoComplete="organization" placeholder="Acme Corp" className={FIELD} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="serviceType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={LABEL_CLS}>Service <span aria-hidden="true" className="text-primary">*</span></FormLabel>
                <Select required onValueChange={field.onChange} value={field.value ?? ""}>
                  <FormControl>
                    <SelectTrigger className={FIELD}>
                      <SelectValue placeholder="Select a service…" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {serviceOptions.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={LABEL_CLS}>Tell us about your site <span aria-hidden="true" className="text-primary">*</span></FormLabel>
                <FormControl>
                  <Textarea
                    required
                    rows={5}
                    placeholder="Location, site type, hours of coverage needed, anything that's been happening…"
                    className={cn(FIELD, "resize-y")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="group/cta inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 disabled:opacity-70"
          >
            Open quote email
            <Mail className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" aria-hidden="true" />
          </button>
          <p className="text-center text-sm text-gray-600" role="status">
            {draftHref
              ? <>Send the draft from your email app to complete your request. <a className="text-primary underline" href={draftHref}>Open the draft again</a>.</>
              : "Your email app opens a draft for you to review and send."}
          </p>
          <p className="break-words text-center text-sm text-gray-600">
            You can also email <a className="text-primary underline" href={`mailto:${site.email}`}>{site.email}</a>
            {" "}or call <a className="text-primary underline" href={site.phone.href}>{site.phone.display}</a>.
          </p>
        </form>
      </Form>
    </div>
  );
}
