"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { WorkList } from "@/components/sections/WorkList";
import { localizeWork } from "@/lib/localizeWork";
import type { WorkSummary } from "@/lib/work";
import { useLanguage } from "./LanguageProvider";

export function WorkScreen({ items }: { items: WorkSummary[] }) {
  const { text, language } = useLanguage();

  return (
    <Reveal>
    <Intro>
      <WorkList title={text.workTitle} items={items.map((item) => localizeWork(item, language))} emptyText={text.workEmpty} />
    </Intro>
    </Reveal>
  );
}
