"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { FileText } from "lucide-react";
import type { Content } from "@/data/content";

type Props = {
  t: Content["sample"];
};

export default function SamplePreview({ t }: Props) {
  // Store the tab number, so it stays selected when the language changes
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = t.tabs.length;
    let next: number;

    if (event.key === "ArrowRight") next = (active + 1) % count;
    else if (event.key === "ArrowLeft") next = (active - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;

    event.preventDefault(); // stops Home/End from scrolling the page
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="sample" className="bg-cream">
      <div className="mx-auto max-w-3xl px-4 py-12 lg:py-20">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">
          {t.title}
        </h2>

        {/* Tab buttons */}
        <div role="tablist" className="mt-8 flex flex-wrap justify-center gap-2">
          {t.tabs.map((tab, index) => (
            <button
              key={index}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`sample-tab-${index}`}
              aria-selected={active === index}
              aria-controls="sample-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={handleKeyDown}
              className={`rounded-full border-2 border-navy px-4 py-2 text-sm font-bold transition-colors active:opacity-80 ${
                active === index ? "bg-navy text-white" : "bg-white text-navy"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          role="tabpanel"
          id="sample-panel"
          aria-labelledby={`sample-tab-${active}`}
          tabIndex={0}
          className="mt-6 flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-navy/10 bg-white p-6 text-center"
        >
          <FileText size={40} aria-hidden="true" className="text-gold" />
          <h3 className="font-bold text-navy">{t.tabs[active]}</h3>
          {/* TODO: show approved sample questions here */}
          <p>{t.pending}</p>
        </div>

        <p className="mt-4 text-center text-sm">{t.disclaimer}</p>
      </div>
    </section>
  );
}