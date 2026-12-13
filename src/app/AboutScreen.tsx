"use client";

import { About } from "@/components/sections/About";
import { useLanguage } from "./LanguageProvider";

export function AboutScreen() {
  const { text } = useLanguage();

  return <About title={text.aboutTitle} text={text.aboutText} portraitAlt={text.portrait} />;
}
