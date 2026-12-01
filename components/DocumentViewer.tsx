"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certificates } from "@/lib/content";
import { getLenis } from "@/components/providers/SmoothScroll";

/** Buttons that open each official document in an accessible <dialog>. */
export default function DocumentViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (current !== null) {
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
      <div className="grid gap-4 md:grid-cols-3">
        {certificates.map((c, i) => (
          <button
            key={c.code}
            type="button"
            onClick={() => setCurrent(i)}
            className="flex items-center justify-between rounded-full border border-ink/15 px-6 py-4 text-left text-sm transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            View {c.title} document
            <span aria-hidden>↗</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="m-auto max-h-[92vh] w-[min(92vw,56rem)] overflow-hidden rounded-[1.5rem] bg-paper p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
        aria-label={doc ? `${doc.title} document` : "Document"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        {doc && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="font-medium">{doc.title}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="rounded-full border border-ink/15 px-4 py-1.5 text-sm hover:bg-ink hover:text-ivory"
              >
                Close
              </button>
            </div>
            <div className="overflow-auto bg-ivory p-4" data-lenis-prevent>
              <Image
                src={doc.src}
                alt={`${doc.title} certificate issued to ${"Restore Health Services"}`}
                width={1200}
                height={1600}
                className="mx-auto h-auto w-full max-w-3xl rounded-lg shadow-lg"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
