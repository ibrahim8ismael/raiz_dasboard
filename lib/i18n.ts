export const langs = ["ar", "en"] as const;
export type Lang = (typeof langs)[number];

/** One piece of text in both languages. */
export type Text = Record<Lang, string>;

export const isLang = (value: string): value is Lang =>
  (langs as readonly string[]).includes(value);

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

export const x = (ar: string, en: string): Text => ({ ar, en });
