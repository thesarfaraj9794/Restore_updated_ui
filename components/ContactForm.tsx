"use client";

import { useEffect, useRef, useState } from "react";
import { company, plans, services } from "@/lib/content";

const topics = ["General question", ...plans.map((p) => `Plan: ${p.name}`), ...services.map((s) => `Service: ${s.name}`)];

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

/**
 * No backend: the form composes the enquiry and hands it to the visitor's
 * email app (to the helpline) or WhatsApp — whichever they choose.
 */
export default function ContactForm() {
  const topicRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | "email" | "whatsapp">(null);

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    // pre-select the plan when arriving from an "Enquire" button
    if (plan && topicRef.current && topics.includes(`Plan: ${plan}`)) topicRef.current.value = `Plan: ${plan}`;
  }, []);

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const topic = v("topic");
    const e: Errors = {};
    if (!v("name")) e.name = "Please tell us your name.";
    if (!/^[+\d][\d\s-]{8,}$/.test(v("phone"))) e.phone = "Enter a valid phone number.";
    if (v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))) e.email = "That email doesn't look right.";
    if (!v("message")) e.message = "Add a short message so we can help.";
    setErrors(e);
    if (Object.keys(e).length) return null;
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

  const field =
    "peer w-full rounded-none border-0 border-b border-ink/20 bg-transparent px-0 pt-6 pb-3 text-lg outline-none transition-colors placeholder:text-transparent focus:border-ink focus:ring-0";
  const label =
    "pointer-events-none absolute top-6 left-0 origin-left text-stone transition-all duration-300 peer-focus:top-0 peer-focus:scale-75 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-75";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div>
        <p className="eyebrow mb-4 text-stone">I&apos;m asking about</p>
        <select
          ref={topicRef}
          name="topic"
          defaultValue={topics[0]}
          className="w-full rounded-full border border-ink/20 bg-paper px-5 py-3 text-sm outline-none focus:border-ink"
          aria-label="Topic"
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {(
          [
            ["name", "Full name", "text", "name"],
            ["phone", "Phone number", "tel", "tel"],
          ] as const
        ).map(([n, l, t, ac]) => (
          <div key={n} className="relative">
            <input id={n} name={n} type={t} autoComplete={ac} placeholder={l} className={field} aria-invalid={!!errors[n]} aria-describedby={errors[n] ? `${n}-err` : undefined} />
            <label htmlFor={n} className={label}>
              {l}
            </label>
            {errors[n] && (
              <p id={`${n}-err`} className="mt-2 text-sm text-red-700">
                {errors[n]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="relative">
        <input id="email" name="email" type="email" autoComplete="email" placeholder="Email (optional)" className={field} aria-invalid={!!errors.email} />
        <label htmlFor="email" className={label}>
          Email (optional)
        </label>
        {errors.email && <p className="mt-2 text-sm text-red-700">{errors.email}</p>}
      </div>

      <div className="relative">
        <textarea id="message" name="message" rows={4} placeholder="How can we help?" className={`${field} resize-none`} aria-invalid={!!errors.message} />
        <label htmlFor="message" className={label}>
          How can we help?
        </label>
        {errors.message && <p className="mt-2 text-sm text-red-700">{errors.message}</p>}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="rounded-full bg-ink px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-pine">
          Send by email
        </button>
        <button
          type="button"
          onClick={onWhatsApp}
          className="rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition-colors hover:border-ink"
        >
          Send on WhatsApp
        </button>
      </div>

      <p role="status" className="min-h-6 text-sm text-moss">
        {sent === "email" && "Your email app should open with the message ready — just press send."}
        {sent === "whatsapp" && "WhatsApp opened in a new tab with your message ready."}
      </p>
    </form>
  );
}
