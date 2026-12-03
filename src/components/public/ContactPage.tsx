"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { PageHero } from "@/components/Homepages/parts";
import Quote from "@/components/Homepages/Quote";
import SocialIcons from "@/components/shared/socialIcons";
import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import { telLink, whatsappLink } from "@/lib/website";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

// Dashboard → Website → Contact (texts) + Brand & Contact (details, map)
export default function ContactPage() {
  const { t } = useLang();
  const { settings } = useWebsite();
  const section = useSection("contact.main");

  const cards = [
    settings.phone && {
      icon: Phone,
      title: t("Call us", "Appelez-nous"),
      value: settings.phone,
      href: telLink(settings.phone),
    },
    settings.whatsapp && {
      icon: MessageCircle,
      title: "WhatsApp",
      value: settings.whatsapp,
      href: whatsappLink(settings.whatsapp),
    },
    settings.email && {
      icon: Mail,
      title: t("Write to us", "Écrivez-nous"),
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    {
      icon: Clock,
      title: t("Opening hours", "Horaires"),
      value:
        settings.businessHours ||
        t("Mon - Sat : 9:00 - 17:00", "Lun - Sam : 9:00 - 17:00"),
      href: undefined,
    },
  ].filter(Boolean) as {
    icon: typeof Phone;
    title: string;
    value: string;
    href?: string;
  }[];

  const mapQuery = encodeURIComponent(
    settings.address || "Akwa, Douala, Cameroun",
  );
  const mapUrl =
    settings.mapEmbedUrl ||
    `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow={section.text("subtitle", t("Contact Us", "Contactez-nous"))}
        title={section.text(
          "title",
          t(
            "Let's talk about your *logistics project*",
            "Parlons de votre *projet logistique*",
          ),
        )}
        text={section.text(
          "body",
          t(
            "Our team answers Monday to Saturday, 9:00 to 17:00.",
            "Notre équipe vous répond du lundi au samedi, de 9h à 17h.",
          ),
        )}
      />

      <section className="relative z-10 -mt-12 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            const body = (
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-white bg-white p-5 shadow-[0_15px_40px_rgba(30,71,116,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(35,132,198,0.18)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#2384c6] transition-colors group-hover:bg-[#2384c6] group-hover:text-white">
                  <Icon size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {card.title}
                  </span>
                  <span className="mt-0.5 block break-words text-sm font-bold text-[#123c68]">
                    {card.value}
                  </span>
                </span>
              </div>
            );

            return card.href ? (
              <a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  card.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {body}
              </a>
            ) : (
              <div key={card.title}>{body}</div>
            );
          })}
        </div>
      </section>

      <Quote />

      <section className="bg-white px-5 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-[#1e5a96] to-[#2384c6] p-8 text-white">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <MapPin size={22} />
            </span>
            <h2 className="mt-5 text-2xl font-bold">
              {t("Visit us", "Rendez-nous visite")}
            </h2>
            <p className="mt-3 text-base leading-7 text-sky-50">
              {settings.address ||
                "616 Rue des écoles, Akwa-Douala (Carrefour Idéal), Cameroun"}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1e4774] transition hover:-translate-y-0.5"
            >
              <MapPin size={16} />
              {t("Open in Google Maps", "Ouvrir dans Google Maps")}
            </a>
            <SocialIcons className="mt-8" />
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-slate-100 shadow-sm">
            <iframe
              title={t("Map", "Carte")}
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
