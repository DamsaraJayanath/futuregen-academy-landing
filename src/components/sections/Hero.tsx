import Image from "next/image";
import { ArrowRight, Check, FileText, Printer, Sparkles } from "lucide-react";
import { hero, type Lang } from "@/data/hero";

export default function Hero({ lang = "si" }: { lang?: Lang }) {
  const t = hero[lang];
  const button =
    "inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-lg active:scale-100 motion-reduce:transition-none motion-reduce:transform-none";

  return (
    <section lang={lang} className="overflow-hidden bg-[#FAF6EE] text-[#141F3D]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-14">
        <div className="min-[1400px]:-translate-x-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-1 text-sm font-semibold shadow-sm">
            <Sparkles aria-hidden className="size-4 text-[#8A6500]" />
            {t.badge}
          </p>
          <h1 className="mt-5 max-w-2xl text-6xl font-extrabold leading-[1.4] sm:text-5xl lg:text-6xl lg:leading-[1.35]">
            {t.title}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-[#454B5C] sm:text-lg">
            {t.subtitle.split(/(Google Gemini|FutureGen)/).map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="font-bold text-[#141F3D]">{part}</strong>
              ) : (
                part
              )
            )}
          </p>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row">
            <a href="/register" className={`${button} bg-[#F5B418] hover:bg-[#E5A50C]`}>
              {t.primary}
              <ArrowRight aria-hidden className="size-5" />
            </a>
            <a href="#sample" className={`${button} border border-[#141F3D] bg-white hover:bg-slate-50`}>
              <FileText aria-hidden className="size-5" />
              {t.secondary}
            </a>
          </div>

          <ul className="mt-6 max-w-md space-y-2 border-t border-slate-200 pt-5">
            {t.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-base">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1E7D46]">
                  <Check aria-hidden className="size-3 text-white" strokeWidth={4} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-lg pb-8 lg:mr-3 min-[1400px]:translate-x-12">
          {/* Soft offset arch behind the photo */}
          <div aria-hidden className="absolute -right-3 -top-3 bottom-11 left-3 rounded-t-full border border-slate-300 bg-[#EBE6DD]" />
          <div className="relative aspect-[4/5] lg:aspect-[9/10] overflow-hidden rounded-t-full bg-[#FCEBBF]">
            <Image
              src="/images/hero1.png"
              alt={t.imageAlt}
              fill
              priority
              sizes="(min-width: 480px) 448px, 100vw"
              className="object-cover"
            />
          </div>

          <p className="absolute right-0 top-10 flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold shadow-lg">
            <span aria-hidden className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-2.5 rounded-full bg-green-500 shadow-[0_0_8px_2px_rgba(34,197,94,0.7)]" />
          </span>
            {t.syllabus}
          </p>

          <div className="absolute bottom-0 left-0 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:-left-6 sm:w-72">
            <div className="flex items-center justify-between gap-2">
              <p className="text-base font-bold">{t.paper}</p>
              <span className="rounded-full bg-[#DDE4FF] px-2 py-0.5 text-xs font-semibold">A4 PDF</span>
            </div>
            <div aria-hidden className="mt-3 space-y-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex items-center gap-3 text-xs">
                  <span>{n}.</span>
                  <span className="h-2.5 flex-1 rounded-full bg-[#EBE6DD]" />
                  <Check className="size-4 text-red-700" />
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-3 text-xs text-slate-600">
              <Printer aria-hidden className="size-4 shrink-0" />
              {t.paperNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}