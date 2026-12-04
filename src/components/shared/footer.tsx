"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import { telLink } from "@/lib/website";
import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import SocialIcons from "./socialIcons";

// ========================================
// FOOTER
// Texts: Dashboard → Website → All pages → Footer
// Phones, email, address, hours, social links: Dashboard → Website → Brand & Contact
// Services column: Dashboard → Website → Home → Services grid
// ========================================

type Label = [en: string, fr: string];

const FALLBACK_SERVICES: { url: string; title: Label }[] = [
  { url: "/services/air-freight", title: ["Air Cargo", "Air Cargo"] },
  {
    url: "/services/sea-freight",
    title: ["Sea Groupage", "Groupage Maritime"],
  },
  {
    url: "/services/road-transport",
    title: ["Road Transport", "Transport Routier"],
  },
  {
    url: "/services/customs",
    title: ["Transit & Customs", "Transit – Douane"],
  },
  { url: "/services/logistics", title: ["Logistics", "Logistique"] },
];

const QUICK_LINKS: { href: string; label: Label }[] = [
  { href: "/", label: ["Home", "Accueil"] },
  { href: "/about", label: ["About Intrad", "À propos de Intrad"] },
  { href: "/services", label: ["Our Services", "Nos Services"] },
  { href: "/purchase", label: ["Purchasing Center", "Centrale d'Achat"] },
  { href: "/tracking", label: ["Track a Shipment", "Suivre une expédition"] },
  {
    href: "/open-account",
    label: ["Open a business account", "Ouvrir un compte pro"],
  },
  { href: "/contact", label: ["Contact Us", "Contactez-nous"] },
];

function ColumnTitle({ children }: { children: string }) {
  return (
    <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.14em] text-white">
      {children}
      <span className="mt-3 block h-0.5 w-10 rounded-full bg-[#e3262e]" />
    </h4>
  );
}

const linkClass =
  "group inline-flex items-center gap-2 text-sm text-sky-100/90 transition hover:text-white";

export default function Footer() {
  const { t } = useLang();
  const { settings } = useWebsite();
  const footer = useSection("global.footer");
  const servicesSection = useSection("home.services");

  const phones = [settings.phone, settings.whatsapp].filter(
    Boolean,
  ) as string[];
  const hours =
    settings.businessHours ||
    t("Mon - Sat : 9:00 - 17:00", "Lun - Sam : 9:00 - 17:00");

  const services = servicesSection
    .items(
      FALLBACK_SERVICES.map((item) => ({
        url: item.url,
        title: t(...item.title),
      })),
    )
    .filter((item) => item.url && item.title)
    .slice(0, 6);

  const ctaButton = footer.text(
    "buttonText",
    t("Get a Quote", "Obtenez une Cotation"),
  );
  const ctaLink = footer.text("buttonUrl", "/contact#quote");

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#1b5489] via-[#1f65a3] to-[#2384c6] text-sky-50 print:hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[50px] border-white/[0.06]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      {/* Call to action */}
      {!footer.hidden && (
        <div className="relative mx-auto max-w-[1400px] px-4 pt-14 sm:px-6 lg:px-10">
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-white p-7 shadow-2xl shadow-sky-900/20 sm:p-10 lg:flex-row lg:items-center">
            <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[32px] border-sky-50" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2384c6]">
                {footer.text(
                  "title",
                  t(
                    "Making logistics a strategic and commercial asset",
                    "Faire de la logistique un atout stratégique et commercial",
                  ),
                )}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#123c68] sm:text-3xl">
                {footer.text(
                  "subtitle",
                  t(
                    "Ready to ship with Intrad?",
                    "Prêt à expédier avec Intrad ?",
                  ),
                )}
              </h3>
            </div>

            <div className="relative flex flex-wrap gap-3">
              <Link
                href={ctaLink}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#e3262e] to-[#f0484f] px-6 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition hover:-translate-y-0.5"
              >
                {ctaButton}
                <ArrowRight size={16} />
              </Link>

              {phones[0] && (
                <a
                  href={telLink(phones[0])}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#2384c6] px-6 text-sm font-bold text-[#2384c6] transition hover:bg-[#2384c6] hover:text-white"
                >
                  <Phone size={16} />
                  {phones[0]}
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main footer */}
      <div className="relative mx-auto max-w-[1400px] px-4 pb-14 pt-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Company */}
          <div>
            <Link
              href="/"
              className="inline-flex"
              aria-label={settings.companyName || "Intrad"}
            >
              <BrandLogo light size="lg" />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-sky-100/90">
              {footer.text(
                "body",
                t(
                  "Intrad Cameroun connects Africa and India with air cargo, sea groupage, road transport, customs clearance and a purchasing center.",
                  "Intrad Cameroun relie l'Afrique et l'Inde : air cargo, groupage maritime, transport routier, transit-douane et centrale d'achat.",
                ),
              )}
            </p>

            <SocialIcons className="mt-7" />
          </div>

          {/* Services */}
          <div>
            <ColumnTitle>{t("Our Services", "Nos Services")}</ColumnTitle>

            <ul className="space-y-3.5">
              {services.map((item) => (
                <li key={item.url}>
                  <Link href={item.url as string} className={linkClass}>
                    <ChevronRight
                      size={15}
                      className="text-sky-200 transition-transform group-hover:translate-x-1"
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <ColumnTitle>{t("Quick Links", "Liens rapides")}</ColumnTitle>

            <ul className="space-y-3.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <ChevronRight
                      size={15}
                      className="text-sky-200 transition-transform group-hover:translate-x-1"
                    />
                    {t(...item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColumnTitle>{t("Get in Touch", "Contact")}</ColumnTitle>

            <ul className="space-y-5 text-sm">
              {settings.address && (
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-100 ring-1 ring-white/15">
                    <MapPin size={18} />
                  </span>
                  <span className="pt-2 leading-6 text-sky-50">
                    {settings.address}
                  </span>
                </li>
              )}

              {phones.length > 0 && (
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-100 ring-1 ring-white/15">
                    <Phone size={18} />
                  </span>
                  <span className="flex flex-col leading-6">
                    {phones.map((phone) => (
                      <a
                        key={phone}
                        href={telLink(phone)}
                        className="font-semibold text-white transition hover:text-sky-200"
                      >
                        {phone}
                      </a>
                    ))}
                  </span>
                </li>
              )}

              {settings.email && (
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-100 ring-1 ring-white/15">
                    <Mail size={18} />
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="break-all font-semibold text-white transition hover:text-sky-200"
                  >
                    {settings.email}
                  </a>
                </li>
              )}

              <li className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-100 ring-1 ring-white/15">
                  <Clock size={18} />
                </span>
                <span className="text-sky-50">{hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/15 bg-[#1b5489]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-sky-100/90 sm:flex-row sm:px-6 lg:px-10">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            {settings.companyName || "Intrad Cameroun"}.{" "}
            {t("All rights reserved.", "Tous droits réservés.")}
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              {t("Privacy Policy", "Confidentialité")}
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              {t("Terms of Service", "Conditions")}
            </Link>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={t("Back to top", "Retour en haut")}
              title={t("Back to top", "Retour en haut")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2384c6] transition hover:-translate-y-0.5"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
