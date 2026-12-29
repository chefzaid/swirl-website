import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Bilingual, Lang } from '@/data/portfolio';

export type FaqItem = { question: Bilingual; answer: Bilingual };

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// A date as written in each language: "October 23, 2026", "23 octobre 2026".
export function longDate(value: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(value);
}

// Zero-padded step index: 0 -> "01", 1 -> "02".
export const stepNumber = (index: number) => String(index + 1).padStart(2, '0');

// Schema.org FAQPage node linked to the page's WebPage entity.
export function faqJsonLd(canonical: string, lang: Lang, items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    inLanguage: lang,
    isPartOf: { '@id': `${canonical}#webpage` },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: { '@type': 'Answer', text: item.answer[lang] },
    })),
  };
}
