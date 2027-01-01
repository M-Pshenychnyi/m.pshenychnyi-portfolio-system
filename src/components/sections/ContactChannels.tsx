"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { socialLinks } from "@/lib/socialLinks";

type Props = { email: string; copyLabel: string; copiedText: string; copyFailedText: string };

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Сторінка /contact, канали. До 1024 один під одним, кнопка на всю ширину; від 1024 ліворуч пошта, під нею LinkedIn і Behance, кнопка праворуч.
// Посилання «Резюме (PDF)» з'явиться тут, коли буде файл резюме.
export function ContactChannels({ email, copyLabel, copiedText, copyFailedText }: Props) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      // Браузер не дав доступу до буфера обміну: пошта лишається на сторінці текстом.
      setResult("failed");
    }
  }

  return (
    <section id="contact-channels" className="flex flex-col gap-3 pb-section font-body text-body">
      <ul className="flex flex-col items-start gap-4 lg:grid lg:grid-cols-2 lg:items-center">
        {/* wrap-anywhere: довга адреса пошти переноситься, а не виходить за екран на 375. */}
        <li data-intro="button" className="max-w-full wrap-anywhere lg:col-start-1 lg:row-start-1">
          <a href={`mailto:${email}`} className={linkStyle}>
            {email}
          </a>
        </li>
        {/* flex-col: розтягує обгортку кнопки, щоб w-full у кнопки діяла на всю ширину. */}
        <li data-intro="button" className="flex w-full flex-col lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-auto lg:justify-self-end">
          <Button variant="secondary" onClick={copyEmail} className="w-full lg:w-auto">
            {copyLabel}
          </Button>
        </li>
        <li data-intro="button" className="lg:col-start-1 lg:row-start-2">
          <ul className="flex flex-col gap-4 lg:flex-row lg:gap-6">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkStyle}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </li>
      </ul>
      {/* empty:absolute: порожній блок не додає проміжок, але лишається на сторінці для програм читання. */}
      <p role="status" className="text-caption text-ink-muted empty:absolute lg:text-right">
        {result === "copied" && copiedText}
        {result === "failed" && copyFailedText}
      </p>
    </section>
  );
}
