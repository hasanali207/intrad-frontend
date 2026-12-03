// Small building blocks shared by the public sections.
import type { ReactNode } from "react";

/**
 * Text from the dashboard where *words between stars* are shown in the brand blue:
 *   "Tout ce qu'il faut à votre fret, *au même endroit*"
 */
export function Highlight({
  text,
  className = "text-[#2384c6]",
}: {
  text: string;
  className?: string;
}) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <span key={index} className={className}>
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/** "—— OUR SERVICES" label above a heading */
export function Eyebrow({
  children,
  center = false,
  light = false,
}: {
  children: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-5 flex items-center gap-3 ${center ? "justify-center" : ""}`}
    >
      <span
        className={`h-[2px] w-10 ${light ? "bg-white/70" : "bg-[#20a5e8]"}`}
      />
      <span
        className={`text-xs font-bold uppercase tracking-[3px] ${light ? "text-white" : "text-[#2384c6]"}`}
      >
        {children}
      </span>
      {center && (
        <span
          className={`h-[2px] w-10 ${light ? "bg-white/70" : "bg-[#20a5e8]"}`}
        />
      )}
    </div>
  );
}

/** Body text from the dashboard: one paragraph per line, "## " starts a heading. */
export function RichText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className={`space-y-4 ${className}`}>
      {lines.map((line, index) =>
        line.startsWith("## ") ? (
          <h2
            key={index}
            className="pt-4 text-xl font-bold text-[#123c68] first:pt-0"
          >
            {line.slice(3)}
          </h2>
        ) : (
          <p key={index} className="text-base leading-8 text-slate-600">
            {line}
          </p>
        ),
      )}
    </div>
  );
}

/** Blue page header used on the inner public pages (about, services, contact ...) */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  image?: string | null;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1e5a96] via-[#2384c6] to-[#20a9e8]">
      {image && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1e4774]/90 via-[#2384c6]/75 to-[#20a9e8]/45" />
      <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border-[60px] border-white/[0.06]" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-3xl">
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            <Highlight text={title} className="text-sky-100" />
          </h1>
          {text && (
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
              {text}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
