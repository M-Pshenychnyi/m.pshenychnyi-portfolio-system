"use client";

import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { useLanguage } from "./LanguageProvider";

export function AboutScreen() {
  const { text } = useLanguage();

  return (
    <>
      <AboutIntro title={text.aboutTitle} bio={text.aboutBio} portraitAlt={text.portrait} />
      <AboutExperience title={text.experienceTitle} text={text.experienceText} />
      <AboutFacts title={text.factsTitle} items={text.factItems} />
      <AboutCta text={text.aboutCtaText} writeMe={text.writeMe} />
    </>
  );
}
