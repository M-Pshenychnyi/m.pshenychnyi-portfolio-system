import type { Language } from "@/components/LanguageSwitch";
import type { WorkSummary } from "./work";

/** Тексти роботи вибраною мовою: для `en` беруться англійські поля (порожні вже замінені українськими). */
export function localizeWork<T extends WorkSummary>(work: T, language: Language): T {
  return language === "en" ? { ...work, ...work.en } : work;
}
