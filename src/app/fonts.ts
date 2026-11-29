import { Inter, Noto_Sans, Schibsted_Grotesk } from "next/font/google";

// Schibsted Grotesk не має кирилиці, тому тільки латиниця.
const display = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--next-font-display",
});

const lead = Noto_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--next-font-lead",
});

const body = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--next-font-body",
});

/** Класи, які оголошують змінні шрифтів. Вішаються на <html>. */
export const fontVariables = [display.variable, lead.variable, body.variable];
