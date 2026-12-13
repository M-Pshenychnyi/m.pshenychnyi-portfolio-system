"use client";

import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { useLanguage } from "./LanguageProvider";

export function HomeScreen() {
  const { text } = useLanguage();

  return (
    <>
      <Hero lead={text.lead} writeMe={text.writeMe} viewCases={text.viewCases} portraitAlt={text.portrait} />
      <Cases title={text.casesTitle} />
      <About title={text.homeAboutTitle} text={text.homeAboutText} linkLabel={text.homeAboutLink} />
      <Services title={text.servicesTitle} items={text.serviceItems} />
      <Contact
        title={text.homeContactTitle}
        form={text.contactForm}
        moreBefore={text.homeContactMoreBefore}
        moreLink={text.homeContactMoreLink}
        moreAfter={text.homeContactMoreAfter}
      />
    </>
  );
}
