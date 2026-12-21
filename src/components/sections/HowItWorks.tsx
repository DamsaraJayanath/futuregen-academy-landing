import type { Content } from "@/data/content";

type Props = {
  t: Content["how"];
};

export default function HowItWorks({ t }: Props) {
  return (
    <section id="how" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center lg:py-20">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">{t.title}</h2>

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {t.steps.map((step, index) => (
            <li
              key={step}
              className="flex flex-col items-center gap-4 rounded-2xl border border-navy/10 bg-cream p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-navy text-lg font-bold text-gold">
                {index + 1}
              </span>
              <p className="font-medium">{step}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-bold text-navy">{t.note}</p>
        <p className="mx-auto mt-3 max-w-2xl rounded-xl bg-gold/20 px-4 py-3">
          {t.check}
        </p>
      </div>
    </section>
  );
}