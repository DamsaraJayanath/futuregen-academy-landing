"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/sections/Navbar";
import { content, type Lang } from "@/data/content";
import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import ProductInside from "@/components/sections/ProductInside";
import HowItWorks from "@/components/sections/HowItWorks";
import SamplePreview from "@/components/sections/SamplePreview";
import TrustBanner from "@/components/sections/TrustBanner";
import RegistrationCta from "@/components/sections/RegistrationCta";
import FaqAccordion from "@/components/sections/FaqAccordion";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("si");
  const t = content[lang];

  // Keeps <html lang> in step with the visible language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Navbar t={t.nav} onToggleLang={() => setLang((current) => (current === "si" ? "en" : "si"))} />
      <main>
        <Hero lang={lang} />
        <ProblemSolution t={t.problem} />
        <ProductInside t={t.inside} />
        <HowItWorks t={t.how} />
        <SamplePreview t={t.sample} />
        <TrustBanner t={t.trust} />
        <RegistrationCta t={t.register} />
        <FaqAccordion t={t.faq} />
        <Footer t={t.footer} />
      </main>
    </>
  );
}