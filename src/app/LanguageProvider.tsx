"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type Language } from "@/components/LanguageSwitch";
import { texts } from "./texts";

// Вибрана мова зберігається в браузері й повертається при наступному відкритті.
const STORAGE_KEY = "language";

function isLanguage(value: string | null): value is Language {
  return value === "uk" || value === "en";
}

type LanguageContextValue = {
  language: Language;
  changeLanguage: (next: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Одна мова на весь сайт: її читають шапка, футер і сторінки.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("uk");

  // Читаємо збережену мову після першого рендеру, щоб сервер і браузер показали однаковий HTML.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isLanguage(saved)) setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return <LanguageContext value={{ language, changeLanguage }}>{children}</LanguageContext>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage працює лише всередині LanguageProvider");
  return { ...context, text: texts[context.language] };
}
