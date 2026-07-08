import "server-only";
import { en } from "../../lang/en";
import { es } from "../../lang/es";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale } from "./types";
export type { Case, ScenarioGroup, ScenarioRow, Dot } from "./types";

const enDict: Dictionary = {
  ...(en as unknown as Dictionary),
  scenarios: { ...(en.scenarios as unknown as Omit<Dictionary["scenarios"], "image">), image: "/portfolio/banner-app.png" },
};
const esDict: Dictionary = {
  ...(es as unknown as Dictionary),
  scenarios: { ...(es.scenarios as unknown as Omit<Dictionary["scenarios"], "image">), image: "/portfolio/banner-app.png" },
};

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => enDict,
  es: async () => esDict,
};

export const locales: readonly Locale[] = ["en", "es"] as const;
export const defaultLocale: Locale = "es";

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
