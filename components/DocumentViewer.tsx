"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificates } from "@/lib/content";
import { useAppReady } from "@/lib/loader";
import { getLenis } from "@/components/providers/SmoothScroll";
import Icon from "./ui/Icon";

/**
 * Certificate cards. Each document sits on a framed "desk"; cards deal in on scroll and the
 * paper tilts toward the pointer (GSAP). "View Certificate" opens an accessible <dialog>
 * with previous / next navigation.
 */
export default function DocumentViewer() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const ready = useAppReady();

  // open / close the dialog
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (current !== null && !d.open) {
      d.showModal();
      getLenis()?.stop();
    }
    const onClose = () => {
      setCurrent(null);
      getLenis()?.start();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [current]);

  // animate the document in whenever it changes
  useEffect(() => {
    if (current === null || !sheet.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(sheet.current, { y: 30, scale: 0.94, autoAlpha: 0, rotationX: 8, transformPerspective: 1200 }, { y: 0, scale: 1, autoAlpha: 1, rotationX: 0, duration: 0.6, ease: "expo.out" });
  }, [current]);

  const step = (dir: 1 | -1) => setCurrent((c) => (c === null ? c : (c + dir + certificates.length) % certificates.length));

  useGSAP(
    () => {
      if (!ready) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-cert]");
        cards.forEach((card) => {
          gsap.set(card, { y: 70, autoAlpha: 0 });
          gsap.set(card.querySelector("[data-paper]"), { y: 60, rotation: -8, scale: 0.85, transformPerspective: 1000 });
        });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((card, i) => {
              gsap
                .timeline({ delay: i * 0.15 })
                .to(card, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" })
                .to(card.querySelector("[data-paper]"), { y: 0, rotation: 0, scale: 1, duration: 1.3, ease: "elastic.out(1, 0.7)" }, 0.2)
                .from(card.querySelector("[data-seal]"), { scale: 0, rotation: -120, duration: 0.8, ease: "back.out(2)" }, 0.6);
            }),
        });
      });

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const offs = gsap.utils.toArray<HTMLElement>("[data-cert]").map((card) => {
          const paper = card.querySelector<HTMLElement>("[data-paper]")!;
          const shine = card.querySelector<HTMLElement>("[data-shine]")!;
          const rx = gsap.quickTo(paper, "rotationX", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(paper, "rotationY", { duration: 0.6, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            rx(-y * 14);
            ry(x * 16);
          };
          const enter = () => {
            gsap.to(paper, { scale: 1.05, z: 40, duration: 0.6, ease: "power3.out" });
            gsap.fromTo(shine, { xPercent: -120 }, { xPercent: 120, duration: 1.1, ease: "power2.inOut" });
          };
          const leave = () => {
            rx(0);
            ry(0);
            gsap.to(paper, { scale: 1, z: 0, duration: 0.8, ease: "elastic.out(1, 0.6)" });
          };
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          return () => {
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointerleave", leave);
          };
        });
        return () => offs.forEach((off) => off());
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  const doc = current !== null ? certificates[current] : null;

  return (
    <>
      <div ref={root} className="grid gap-6 md:grid-cols-3 lg:gap-8">
        {certificates.map((c, i) => (
          <article key={c.title} data-cert className="card group flex flex-col overflow-hidden rounded-[1.6rem] p-2">
            {/* desk: dotted mint backdrop the paper floats on */}
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`View ${c.title}`}
              className="relative flex h-80 items-center justify-center overflow-hidden rounded-[1.2rem] bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#eef6f0_55%,#e2efe6_100%)] [perspective:1000px] dark:bg-[radial-gradient(circle_at_30%_20%,#1d3a2a_0%,#12271b_100%)] lg:h-96"
            >
              <span aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(23,102,61,0.12)_1px,transparent_1.2px)] [background-size:16px_16px]" />
              <span aria-hidden className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-gold/15 blur-2xl" />

              <div data-paper className={`relative z-10 [transform-style:preserve-3d] ${c.w > c.h ? "w-[86%]" : ""}`}>
                <div className="relative overflow-hidden rounded-md bg-white p-1.5 shadow-[0_2px_6px_rgba(10,43,25,0.08),0_28px_50px_-18px_rgba(10,43,25,0.45)]">
                  <Image
                    src={c.src}
                    alt={c.title}
                    width={c.w}
                    height={c.h}
                    sizes="(min-width:768px) 30vw, 90vw"
                    className={`rounded-sm ${c.w > c.h ? "h-auto w-full" : "h-[16.5rem] w-auto lg:h-[20rem]"}`}
                  />
                  <span data-shine aria-hidden className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.75)_50%,transparent_65%)]" />
                </div>
              </div>

              <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[0.62rem] font-bold tracking-wide text-white uppercase shadow-md">
                <Icon name="check" className="h-3 w-3" strokeWidth={3} /> Verified
              </span>
              <span
                data-seal
                aria-hidden
                className="absolute right-4 bottom-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[conic-gradient(from_200deg,#e9c46a,#b8862b,#f3d98b,#b8862b,#e9c46a)] text-brand-900 shadow-lg ring-4 ring-white/70"
              >
                <Icon name="award" className="h-5.5 w-5.5" />
              </span>
            </button>

            <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
              <p className="text-[0.65rem] font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">{c.issuer}</p>
              <h3 className="mt-1.5 text-lg font-extrabold text-fg">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-bold text-white transition-colors hover:bg-brand-600"
              >
                View Certificate <Icon name="arrow-up-right" className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="m-auto max-h-[92vh] w-[min(94vw,56rem)] overflow-hidden rounded-2xl bg-surface p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-sm"
        aria-label={doc ? doc.title : "Certificate"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {doc && current !== null && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <div className="min-w-0">
                <p className="text-[0.62rem] font-bold tracking-[0.14em] text-gold-600 uppercase dark:text-gold">{doc.issuer}</p>
                <p className="truncate font-bold">{doc.title}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-1 text-xs font-semibold text-muted tabular-nums">
                  {current + 1} / {certificates.length}
                </span>
                <button type="button" onClick={() => step(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:bg-subtle" aria-label="Previous certificate">
                  <Icon name="arrow" className="h-4 w-4 rotate-180" />
                </button>
                <button type="button" onClick={() => step(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:bg-subtle" aria-label="Next certificate">
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => dialog.current?.close()} className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-600" aria-label="Close">
                  <Icon name="x" className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="overflow-auto bg-[radial-gradient(rgba(23,102,61,0.1)_1px,transparent_1.2px)] bg-subtle [background-size:16px_16px] p-4 md:p-8" data-lenis-prevent>
              <div ref={sheet} key={doc.src}>
                <Image src={doc.src} alt={doc.title} width={doc.w} height={doc.h} className="mx-auto h-auto w-full max-w-3xl rounded-lg bg-white p-2 shadow-2xl" />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
