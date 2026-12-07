"use client";

import { useEffect, useState } from "react";

export function LanguageSwitcher({ defaultLang = "es", onLangChange }: { defaultLang?: "es" | "en"; onLangChange: (lang: "es" | "en") => void }) {
  const [lang, setLang] = useState<"es" | "en">(defaultLang);

  useEffect(() => {
    // Persistir en localStorage
    localStorage.setItem("viajandowild-lang", lang);
    // Actualizar atributo html
    document.documentElement.lang = lang;
    onLangChange(lang);
  }, [lang]);

  return null;
}