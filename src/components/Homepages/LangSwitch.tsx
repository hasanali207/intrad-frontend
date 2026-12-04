"use client";

import { useLang } from "./LanguageProvider";

// FR / EN switch. `dark` = for dark backgrounds.
export default function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language / Langue"
      className={`inline-flex items-center border font-mono text-[11px] ${dark ? "border-white/25" : "border-[#0c0d10]"}`}
    >
      {(["fr", "en"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`h-7 min-w-9 px-2 uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a8fe3] ${
              active
                ? dark
                  ? "bg-white text-[#0c0d10]"
                  : "bg-[#0c0d10] text-white"
                : dark
                  ? "text-white/60 hover:text-white"
                  : "text-[#6b6f76] hover:text-[#0c0d10]"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
