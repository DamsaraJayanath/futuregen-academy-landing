
import Image from "next/image";
import type { Content } from "@/data/content";

type Props = {
  t: Content["trust"];
};

export default function TrustBanner({ t }: Props) {
  return (
    <section id="trust" className="bg-navy text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 py-12 text-center lg:py-16">
        <Image
          src="/logo/ymba-futuregen-logo.png"
          alt="YMBA FutureGen logo"
          width={64}
          height={64}
          className="rounded-xl object-contain"
        />

        <h2 className="max-w-3xl text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">
          {t.title}
        </h2>

        {/* TODO: Add the approved mission statement */}
      </div>
    </section>
  );
}
