export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

// English-first for now: English is the default for new visitors without a preference.
// Arabic stays fully available via the language switch (and for Arabic browsers).
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/**
 * Arabic is temporarily not offered to visitors: English pages hide the language
 * switch and every new visit lands on English. Arabic pages still exist and keep
 * their "English" link, so nobody gets stuck. Set to true to bring Arabic back.
 */
export const offerArabic = false;

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function dir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export const ogLocale: Record<Locale, string> = { ar: "ar_EG", en: "en_US" };
export const htmlLang: Record<Locale, string> = { ar: "ar-EG", en: "en" };

/** A bilingual string. Every piece of user-facing copy is authored in both languages. */
export type L10n<T = string> = Record<Locale, T>;

export function t<T>(value: L10n<T>, locale: Locale): T {
  return value[locale];
}
