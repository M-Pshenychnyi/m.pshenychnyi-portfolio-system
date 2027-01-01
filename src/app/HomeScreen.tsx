"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { localizeWork } from "@/lib/localizeWork";
import type { WorkSummary } from "@/lib/work";
import { useLanguage } from "./LanguageProvider";

export function HomeScreen({ work }: { work: WorkSummary[] }) {
  const { text, language } = useLanguage();

  return (
    <Reveal>
      <Intro>
        <Hero lead={text.lead} writeMe={text.writeMe} viewCases={text.viewCases} portraitAlt={text.portrait} />
      </Intro>
      <Cases title={text.casesTitle} items={work.map((item) => localizeWork(item, language))} allLabel={text.allWork} emptyText={text.workEmpty} />
      <About title={text.homeAboutTitle} text={text.homeAboutText} linkLabel={text.homeAboutLink} />
      <Services title={text.servicesTitle} items={text.serviceItems} />
      <Contact
        title={text.homeContactTitle}
        form={text.contactForm}
        moreBefore={text.homeContactMoreBefore}
        moreLink={text.homeContactMoreLink}
        moreAfter={text.homeContactMoreAfter}
      />
    </Reveal>
  );
}
