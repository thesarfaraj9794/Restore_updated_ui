"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certificates } from "@/lib/content";
import { getLenis } from "@/components/providers/SmoothScroll";
import Icon from "./ui/Icon";

/** Certificate cards; "View Certificate" opens the document in an accessible <dialog>. */
export default function DocumentViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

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

  const doc = current !== null ? certificates[current] : null;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {certificates.map((c, i) => (
          <article key={c.title} className="card group flex flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => setCurrent(i)}
              className="relative block aspect-[4/5] overflow-hidden bg-subtle"
              aria-label={`View ${c.title}`}
            >
              <Image
                src={c.src}
                alt={c.title}
                fill
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[0.65rem] font-bold tracking-wide text-white uppercase">
                <Icon name="check" className="h-3 w-3" strokeWidth={3} /> Verified document
              </span>
            </button>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-bold text-fg">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-bold text-white hover:bg-brand-600"
              >
                View Certificate <Icon name="arrow-up-right" className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="m-auto max-h-[92vh] w-[min(94vw,56rem)] overflow-hidden rounded-2xl bg-surface p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        aria-label={doc ? doc.title : "Certificate"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        {doc && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <p className="font-bold">{doc.title}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:bg-subtle"
                aria-label="Close"
              >
                <Icon name="x" className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto bg-subtle p-4" data-lenis-prevent>
              <Image src={doc.src} alt={doc.title} width={doc.w} height={doc.h} className="mx-auto h-auto w-full max-w-3xl rounded-lg shadow-lg" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
