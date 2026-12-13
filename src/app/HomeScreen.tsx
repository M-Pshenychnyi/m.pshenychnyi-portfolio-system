"use client";

import { Cases } from "@/components/sections/Cases";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { useLanguage } from "./LanguageProvider";

export function HomeScreen() {
  const { text } = useLanguage();

  return (
    <>
      <Hero lead={text.lead} writeMe={text.writeMe} viewCases={text.viewCases} portraitAlt={text.portrait} />
      <Cases title={text.casesTitle} />
      <Services title={text.servicesTitle} items={text.serviceItems} />
    </>
  );
}
