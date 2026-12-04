"use client";

import { useWebsite } from "@/components/website/WebsiteProvider";
import { Ship } from "lucide-react";

// Logo from Dashboard → Website → Brand (logoUrl / logoDarkUrl), else the drawn Intrad mark.
export default function BrandLogo({
  light = false,
  size = "md",
}: {
  /** for blue / dark backgrounds */
  light?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const { settings } = useWebsite();
  const image = light
    ? settings.logoDarkUrl || settings.logoUrl
    : settings.logoUrl;

  const height = size === "lg" ? "h-14" : size === "sm" ? "h-9" : "h-11";

  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={image}
        alt={settings.companyName || "Intrad"}
        className={`${height} w-auto object-contain ${light && !settings.logoDarkUrl ? "rounded-lg bg-white/95 p-1" : ""}`}
      />
    );
  }

  const circle =
    size === "lg" ? "h-12 w-12" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const word =
    size === "lg" ? "text-[27px]" : size === "sm" ? "text-xl" : "text-[25px]";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative">
        <span
          className={`flex ${circle} items-center justify-center rounded-full ${
            light
              ? "bg-white text-[#2384c6]"
              : "bg-gradient-to-br from-[#20a9e8] to-[#2384c6] text-white shadow-md shadow-sky-500/30"
          }`}
        >
          <Ship size={size === "sm" ? 19 : 24} strokeWidth={1.8} />
        </span>
        <span className="absolute -right-1 -top-1.5 text-lg font-bold leading-none text-[#e3262e]">
          ↗
        </span>
      </span>

      <span>
        <span
          className={`block ${word} font-extrabold leading-none tracking-tight ${
            light ? "text-white" : "text-[#e3262e]"
          }`}
        >
          Intrad
        </span>
        <span
          className={`mt-1 block text-[8px] font-semibold tracking-[1.5px] ${
            light ? "text-sky-100" : "text-slate-500"
          }`}
        >
          LOGISTICS &amp; PROCUREMENT
        </span>
      </span>
    </span>
  );
}
