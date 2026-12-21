import { CircleAlert, CircleCheck } from "lucide-react";
import type { Content } from "@/data/content";

type Props = {
  t: Content["problem"];
};

export default function ProblemSolution({ t }: Props) {
  return (
    <section id="problem" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-navy sm:text-3xl sm:leading-snug">
          {t.title}
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {t.cards.map((card) => (
            <li
              key={card.problem}
              className="rounded-2xl border border-navy/10 bg-cream p-5"
            >
              {/* Problem */}
              <div className="flex items-start gap-3">
                <CircleAlert
                  size={22}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-red-600"
                />
                <h3 className="font-bold text-navy">{card.problem}</h3>
              </div>

              {/* Solution */}
              <div className="mt-3 flex items-start gap-3 border-t border-navy/10 pt-3">
                <CircleCheck
                  size={22}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-green-600"
                />
                <p>{card.solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}