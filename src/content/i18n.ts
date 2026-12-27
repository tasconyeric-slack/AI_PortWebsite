export const locales = ["zh", "en"] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const otherLocale = (locale: Locale): Locale =>
  locale === "en" ? "zh" : "en";

/** Document-level `lang` and `hreflang` value (BCP 47). */
export const htmlLang: Record<Locale, string> = { en: "en", zh: "zh-CN" };
/** Open Graph `og:locale`. */
export const ogLocale: Record<Locale, string> = { en: "en_US", zh: "zh_CN" };
/** The switch shows each language by its own name. */
export const localeName: Record<Locale, string> = { en: "EN", zh: "中文" };

export const homePath = (l: Locale) => (l === "zh" ? "/" : "/en");
