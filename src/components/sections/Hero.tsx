import type { Content } from "@/data/content";
import Image from "next/image";

type Props = {
  t: Content["hero"];
};

export default function Hero({ t }: Props) {
  return (
    <section id="home" className="bg-cream">
       <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-20">
        {/* Text and buttons */}
        <div className="text-center lg:text-left">
          <h1 className="text-3xl font-bold leading-snug text-navy sm:text-4xl lg:text-5xl lg:leading-snug">
            {t.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg">{t.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#register"
              className="rounded-full bg-gold px-6 py-3 text-center font-bold text-navy transition-colors hover:bg-yellow-300 active:opacity-80"
            >
              {t.primary}
            </a>
            <a
              href="#sample"
              className="rounded-full border-2 border-navy px-6 py-3 text-center font-bold text-navy transition-colors hover:bg-navy hover:text-white active:opacity-80"
            >
              {t.secondary}
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
        <Image
            src="/images/mockup-image.png"
            alt={t.imageAlt}
            width={600}
            height={450}
            priority
            className="h-auto w-full rounded-xl object-contain"
        />
        </div>
      </div>
    </section>
  );
}