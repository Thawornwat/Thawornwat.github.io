"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import {
  profiles,
  uiStrings,
  type Locale,
  type ProfileData,
  type UIStrings,
} from "@/data/profile";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  profile: ProfileData;
  t: UIStrings;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("th");

  function toggleLocale() {
    setLocale((prev) => (prev === "th" ? "en" : "th"));
  }

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        profile: profiles[locale],
        t: uiStrings[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
