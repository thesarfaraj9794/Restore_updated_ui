"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/content";
import { getLenis } from "@/components/providers/SmoothScroll";
import Icon from "./ui/Icon";
import RestoreAssistant from "./RestoreAssistant";

/** Back-to-top, Restore Assistant chat and "Raise a Complaint" WhatsApp button, fixed bottom-right. */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => {
          const l = getLenis();
          if (l) l.scrollTo(0);
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Back to top"
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-white shadow-lg transition-all duration-300 hover:bg-brand ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <Icon name="arrow-up" className="h-5 w-5" />
      </button>
      <RestoreAssistant />
      <a
        href={company.complaint}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Raise a Complaint on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#25d366] p-3 font-bold sm:py-3 sm:pr-5 sm:pl-4 text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.6)] transition-transform hover:-translate-y-0.5"
      >
        <span className="relative flex">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
          <Icon name="whatsapp" className="relative h-6 w-6" />
        </span>
        {/* icon-only on phones so the pill doesn't cover page content */}
        <span className="hidden text-sm sm:inline">Raise a Complaint</span>
      </a>
    </div>
  );
}
