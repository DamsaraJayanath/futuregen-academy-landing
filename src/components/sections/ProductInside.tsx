import { ClipboardCheck, FileText, Library, PlayCircle } from "lucide-react";
import type { Content } from "@/data/content";

type Props = {
  t: Content["inside"];
};

// Same order as t.resources: videos, materials, papers, marking schemes
const icons = [PlayCircle, Library, FileText, ClipboardCheck];

export default function ProductInside({ t }: Props) {
  return (
    <section id="inside" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">
          {t.title}
        </h2>

        {/* eBook chapters */}
        <h3 className="mt-10 text-lg font-bold text-navy">{t.chaptersTitle}</h3>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.chapters.map((chapter, index) => (
            <li
              key={chapter}
              className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-5"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-navy">
                {index + 1}
              </span>
              <p className="pt-1 font-medium">{chapter}</p>
            </li>
          ))}
        </ol>

        {/* Learning resources */}
        <h3 className="mt-10 text-lg font-bold text-navy">{t.resourcesTitle}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.resources.map((resource, index) => {
            const Icon = icons[index] ?? FileText;
            return (
              <li
                key={resource}
                className="flex flex-col items-center gap-3 rounded-2xl bg-navy p-5 text-center text-white"
              >
                <Icon size={28} aria-hidden="true" className="text-gold" />
                <p className="font-medium">{resource}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}