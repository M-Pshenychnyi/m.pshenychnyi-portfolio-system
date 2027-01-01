"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { CaseHeader } from "@/components/sections/CaseHeader";
import { OtherWork } from "@/components/sections/OtherWork";
import { localizeWork } from "@/lib/localizeWork";
import type { WorkSummary } from "@/lib/work";
import { useLanguage } from "./LanguageProvider";

type Props = { work: WorkSummary; others: WorkSummary[]; bodies: { uk: ReactNode; en: ReactNode } };

// Сторінка кейсу. Тексти кейсу обох мов готуються на сервері (bodies), показується вибрана мова.
export function CaseScreen({ work, others, bodies }: Props) {
  const { text, language } = useLanguage();

  return (
    <Reveal key={work.slug}>
      <Intro key={work.slug}>
        <CaseHeader work={localizeWork(work, language)} />
      </Intro>
      {bodies[language]}
      <OtherWork title={text.otherWorkTitle} items={others.map((item) => localizeWork(item, language))} />
    </Reveal>
  );
}
