"use client";

import { Languages } from "lucide-react";
import { useLang } from "./LanguageProvider";

// FR / EN pill. `dark` = for blue or photo backgrounds.
export default function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language / Langue"
      className={`inline-flex items-center gap-1 rounded-full p-1 ${
        dark ? "bg-white/15" : "bg-slate-100"
      }`}
    >
      <Languages
        className={`ml-1.5 hidden h-3.5 w-3.5 sm:block ${dark ? "text-white/70" : "text-slate-400"}`}
      />

      {(["fr", "en"] as const).map((code) => {
        const active = lang === code;

        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`h-7 min-w-9 rounded-full px-2.5 text-[11px] font-bold uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              active
                ? "bg-white text-[#2384c6] shadow-sm"
                : dark
                  ? "text-white/80 hover:text-white"
                  : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
