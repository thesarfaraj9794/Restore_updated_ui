"use client";

import { useEffect, useRef, useState } from "react";
import { company, plans, planLabel, allServiceLinks, inr } from "@/lib/content";
import Icon from "./ui/Icon";

const topics = [
  "General enquiry",
  ...plans.map((p) => (p.price === null ? "Plan: Custom (tailored)" : `Plan: ${planLabel(p)} (${p.cover}, ${inr(p.price)})`)),
  ...allServiceLinks.filter((s) => s.slug !== "contact-us").map((s) => `Service: ${s.nav}`),
];

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

/**
 * As on the existing site, submitting connects the visitor to the healthcare
 * team by email (opens their mail app, addressed to the helpline). WhatsApp is
 * offered as an alternative.
 */
export default function ContactForm() {
  const topicRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | "email" | "whatsapp">(null);

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    const match = plan && topics.find((t) => t.startsWith(`Plan: ${plan}`));
    if (match && topicRef.current) topicRef.current.value = match;
  }, []);

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const e: Errors = {};
    if (!v("name")) e.name = "Please enter your full name.";
    if (!/^[+\d][\d\s-]{8,}$/.test(v("phone"))) e.phone = "Please enter a valid phone number.";
    if (v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))) e.email = "Please enter a valid email address.";
    if (!v("message")) e.message = "Please tell us how we can help.";
    setErrors(e);
    if (Object.keys(e).length) return null;
    const topic = v("topic");
    return {
      subject: `${topic} — ${v("name")}`,
      body: `Name: ${v("name")}\nPhone: ${v("phone")}\nEmail: ${v("email") || "—"}\nTopic: ${topic}\n\n${v("message")}`,
    };
  }

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const m = compose(ev.currentTarget);
    if (!m) return;
    window.location.href = `mailto:${company.helpline}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
    setSent("email");
  }

  function onWhatsApp(ev: React.MouseEvent<HTMLButtonElement>) {
    const form = ev.currentTarget.form;
    if (!form) return;
    const m = compose(form);
    if (!m) return;
    window.open(`${company.whatsapp}?text=${encodeURIComponent(m.body)}`, "_blank", "noopener");
    setSent("whatsapp");
  }

  const input =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 text-[0.95rem] text-fg outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-surface aria-[invalid=true]:border-red-500";
  const label = "mb-1.5 block text-sm font-semibold text-fg";
  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="topic" className={label}>
          I&apos;m interested in
        </label>
        <select id="topic" name="topic" ref={topicRef} defaultValue={topics[0]} className={input}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full name <span className="text-red-600">*</span>
          </label>
          <input id="name" name="name" autoComplete="name" placeholder="Your full name" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone number <span className="text-red-600">*</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" className={input} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
          {err("phone")}
        </div>
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email address
        </label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={input} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Your message <span className="text-red-600">*</span>
        </label>
        <textarea id="message" name="message" rows={4} placeholder="Tell us how we can help…" className={`${input} resize-none`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {err("message")}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-600">
          <Icon name="mail" className="h-4 w-4" /> Submit Message
        </button>
        <button
          type="button"
          onClick={onWhatsApp}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25d366] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1fbd5a]"
        >
          <Icon name="whatsapp" className="h-4 w-4" /> Send on WhatsApp
        </button>
      </div>

      <p role="status" className="min-h-5 text-sm font-medium text-brand dark:text-gold">
        {sent === "email" && "Your email app has opened with the message ready — just press send."}
        {sent === "whatsapp" && "WhatsApp opened in a new tab with your message ready."}
      </p>
    </form>
  );
}
