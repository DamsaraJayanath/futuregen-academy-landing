import { ChevronDown } from "lucide-react";
import type { Content } from "@/data/content";

type Props = {
  t: Content["faq"];
};

export default function FaqAccordion({ t }: Props) {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12 lg:py-20">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">
          {t.title}
        </h2>

        <div className="mt-8 flex flex-col gap-3">
          {t.items.map((item, index) => (
            <details
              key={index}
              className="group rounded-2xl border border-navy/10 bg-cream"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 font-bold text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  size={22}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="border-t border-navy/10 p-4">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}