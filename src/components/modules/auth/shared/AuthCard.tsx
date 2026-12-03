"use client";

import LangSwitch from "@/components/Homepages/LangSwitch";
import BrandLogo from "@/components/shared/BrandLogo";
import Link from "next/link";
import type { ReactNode } from "react";

// Small centred card used by forgot-password / reset-password.
export default function AuthCard({
  icon,
  title,
  subtitle,
  children,
  tone = "brand",
}: {
  icon: ReactNode;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  tone?: "brand" | "success";
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f3f8fc] px-4 py-8">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-sky-100 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-sky-100/70 blur-[100px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Accueil">
            <BrandLogo size="sm" />
          </Link>
          <LangSwitch />
        </div>

        <div className="my-auto py-10">
          <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_60px_rgba(35,132,198,0.12)] sm:p-9">
            <div
              className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${
                tone === "success"
                  ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100"
                  : "bg-gradient-to-br from-[#2384c6] to-[#20a9e8] text-white shadow-lg shadow-sky-500/25"
              }`}
            >
              {icon}
            </div>
            <h1 className="text-center text-2xl font-extrabold tracking-tight text-[#1e4774]">
              {title}
            </h1>
            {subtitle && (
              <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-slate-500">
                {subtitle}
              </p>
            )}
            <div className="mt-7">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
