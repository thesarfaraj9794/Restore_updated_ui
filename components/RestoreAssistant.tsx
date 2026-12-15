"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { answer, starters, type Reply } from "@/lib/assistant";
import Icon from "./ui/Icon";

type Msg = { id: number; from: "bot" | "user"; text?: string; reply?: Reply };

const WELCOME: Reply = {
  text: [
    "Hi! I'm the Restore Assistant 👋",
    "Ask me anything about our plans, services, prices, refunds or how to reach us.",
  ],
  next: starters,
};

/** The Restore logo mark (same file as the site header). */
function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/media/logo-mark.png"
      alt=""
      width={34}
      height={41}
      className={`object-contain ${className}`}
    />
  );
}

/** Friendly assistant bot face for the launcher button. Eyes blink; antenna tip glows. */
function BotGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      {/* antenna */}
      <path
        d="M16 4.5v3.5"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle
        cx="16"
        cy="3.6"
        r="2"
        fill="#d9a72e"
        className="motion-safe:animate-pulse"
      />
      {/* ears */}
      <rect x="2.5" y="14" width="3" height="7" rx="1.5" fill="#d9a72e" />
      <rect x="26.5" y="14" width="3" height="7" rx="1.5" fill="#d9a72e" />
      {/* head */}
      <rect x="5" y="8" width="22" height="19" rx="7" fill="#fff" />
      {/* visor */}
      <rect x="8" y="12" width="16" height="9.5" rx="4.75" fill="#0d4426" />
      {/* eyes */}
      <g
        className="origin-center motion-safe:animate-[bot-blink_4s_ease-in-out_infinite]"
        style={{ transformBox: "fill-box" }}
      >
        <ellipse cx="12.6" cy="16.7" rx="1.9" ry="2.1" fill="#7bd35a" />
        <ellipse cx="19.4" cy="16.7" rx="1.9" ry="2.1" fill="#7bd35a" />
      </g>
      {/* smile */}
      <path
        d="M13 23.6q3 1.8 6 0"
        fill="none"
        stroke="#17663d"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BotReply({
  reply,
  onAsk,
}: {
  reply: Reply;
  onAsk: (q: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      {reply.text.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
      {reply.bullets && (
        <ul className="space-y-1.5">
          {reply.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {reply.links && reply.links.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {reply.links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-600"
              >
                {l.label} <Icon name="arrow-up-right" className="h-3 w-3" />
              </a>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-surface px-3 py-1.5 text-xs font-bold text-brand transition-colors hover:border-brand dark:text-gold"
              >
                {l.label} <Icon name="arrow" className="h-3 w-3" />
              </Link>
            ),
          )}
        </div>
      )}
      {reply.next && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {reply.next.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onAsk(n)}
              className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1.5 text-left text-xs font-semibold text-fg transition-colors hover:bg-gold/25"
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Floating chat that answers questions about Restore from the site's own content. */
/** How long after the nudge is closed before it shows again. */
const HINT_EVERY = 2 * 60 * 1000;

export default function RestoreAssistant() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, from: "bot", reply: WELCOME },
  ]);
  const nextId = useRef(1);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  // A gentle nudge 4s after load, then again every 2 minutes after it is closed
  // (paused while the chat itself is open).
  const shownOnce = useRef(false);
  useEffect(() => {
    if (hint || open) return;
    const t = window.setTimeout(
      () => {
        shownOnce.current = true;
        setHint(true);
      },
      shownOnce.current ? HINT_EVERY : 4000,
    );
    return () => window.clearTimeout(t);
  }, [hint, open]);

  useEffect(() => {
    list.current?.scrollTo({
      top: list.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    field.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dismissHint = () => setHint(false);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text || typing) return;
    setMsgs((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answer(text);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { id: nextId.current++, from: "bot", reply }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      {/* panel */}
      <div
        role="dialog"
        aria-label="Restore Assistant"
        aria-hidden={!open}
        className={`fixed right-4 bottom-[9rem] z-50 flex h-[34rem] max-h-[calc(100dvh-16rem)] w-[23rem] max-w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_80px_-20px_rgba(10,43,25,0.45)] transition-all duration-300 sm:right-6 sm:bottom-[9.75rem] sm:max-h-[calc(100dvh-17.5rem)] ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* header */}
        <div className="relative flex items-center gap-3 overflow-hidden bg-[linear-gradient(140deg,#17663d,#0a2b19)] px-4 py-3.5 text-white">
          <span
            aria-hidden
            className="absolute -top-10 -right-10 h-28 w-28 rounded-full border border-gold/25"
          />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand">
            <Logo className="h-7 w-7" />
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-[#7bd35a] ring-2 ring-[#17663d]" />
          </span>
          <div className="relative min-w-0 flex-1">
            <p className="font-extrabold">Restore Assistant</p>
            <p className="text-[0.68rem] text-white/70">
              Instant answers about Restore
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        {/* messages */}
        <div
          ref={list}
          data-lenis-prevent
          className="flex-1 space-y-3 overflow-y-auto bg-bg px-3.5 py-4 text-[0.84rem] leading-relaxed"
          aria-live="polite"
        >
          {msgs.map((m) =>
            m.from === "user" ? (
              <div
                key={m.id}
                className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-white"
              >
                {m.text}
              </div>
            ) : (
              <div key={m.id} className="flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line">
                  <Logo className="h-5 w-5" />
                </span>
                <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-surface px-3.5 py-3 text-fg shadow-sm">
                  {m.reply && <BotReply reply={m.reply} onAsk={ask} />}
                </div>
              </div>
            ),
          )}
          {typing && (
            <div className="flex items-end gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line">
                <Logo className="h-5 w-5" />
              </span>
              <span className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-3.5 py-3">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </span>
            </div>
          )}
        </div>

        {/* input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2 border-t border-line bg-surface p-3"
        >
          <input
            ref={field}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about plans, services, refunds…"
            aria-label="Your question"
            className="min-w-0 flex-1 rounded-full border border-line bg-bg px-4 py-2.5 text-sm text-fg outline-none placeholder:text-muted focus:border-brand"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-600 disabled:opacity-40"
          >
            <Icon name="arrow-up" className="h-4.5 w-4.5" />
          </button>
        </form>
        <p className="bg-surface pb-2 text-center text-[0.6rem] text-muted">
          Automated answers from our website. For anything else, chat with our
          team.
        </p>
      </div>

      {/* launcher */}
      <div className="relative">
        {hint && !open && (
          <div className="absolute right-0 bottom-full mb-3 w-56 rounded-2xl rounded-br-md border border-line bg-surface p-3 pr-7 text-sm font-semibold text-fg shadow-xl">
            Hi! Questions about Restore? Ask me 👋
            <button
              type="button"
              onClick={dismissHint}
              aria-label="Dismiss"
              className="absolute top-2 right-2 text-muted hover:text-fg"
            >
              <Icon name="x" className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            dismissHint();
          }}
          aria-label={
            open ? "Close Restore Assistant" : "Open Restore Assistant"
          }
          aria-expanded={open}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(140deg,#17663d,#0a2b19)] text-white shadow-[0_12px_30px_-8px_rgba(10,43,25,0.6)] ring-2 ring-gold/60 transition-transform hover:-translate-y-0.5"
        >
          {!open && (
            <span
              aria-hidden
              className="absolute inset-0 animate-ping rounded-full bg-brand/30 [animation-duration:2.5s]"
            />
          )}
          {open ? (
            <Icon name="x" className="relative h-6 w-6" />
          ) : (
            <BotGlyph className="relative h-8 w-8" />
          )}
          {!open && (
            <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-gold ring-2 ring-surface" />
          )}
        </button>
      </div>
    </>
  );
}
