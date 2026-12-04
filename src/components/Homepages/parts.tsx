// Small building blocks shared by the public sections.
// INTRAD design: "Trade Terminal" — paper background, black ink, sharp edges,
// one blue accent, mono data labels, tables instead of cards.
import type { ReactNode } from "react";

/**
 * Text from the dashboard where *words between stars* are highlighted:
 *   "Everything your cargo needs, *in one place*"
 */
export function Highlight({
  text,
  className = "text-[#1a8fe3]",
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

/** "[ 01 ] OUR SERVICES ———" label above a heading */
export function Eyebrow({
  children,
  center = false,
  light = false,
  index,
}: {
  children: ReactNode;
  center?: boolean;
  light?: boolean;
  index?: string;
}) {
  return (
    <div
      className={`mb-6 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
        center ? "justify-center" : ""
      } ${light ? "text-[#a9acb2]" : "text-[#6b6f76]"}`}
    >
      <span className={light ? "text-[#5fb4f0]" : "text-[#1a8fe3]"}>
        [{index ?? "■"}]
      </span>
      <span>{children}</span>
      {!center && (
        <span className={`h-px w-16 ${light ? "bg-white/20" : "bg-[#0c0d10]/20"}`} />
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
    <div className={`space-y-5 ${className}`}>
      {lines.map((line, index) =>
        line.startsWith("## ") ? (
          <h2
            key={index}
            className="border-t border-[#0c0d10]/15 pt-6 text-xl font-semibold tracking-tight text-[#0c0d10] first:border-0 first:pt-0"
          >
            {line.slice(3)}
          </h2>
        ) : (
          <p key={index} className="text-base leading-8 text-[#3d4047]">
            {line}
          </p>
        ),
      )}
    </div>
  );
}

/** Faint ruled-paper grid */
export function GridBg({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${
        dark
          ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)]"
          : "bg-[linear-gradient(to_right,rgba(12,13,16,0.06)_1px,transparent_1px)]"
      } bg-[size:calc(100%/12)_100%] ${className}`}
    />
  );
}

/** Flat panel with a mono title bar (sharp corners) */
export function WindowFrame({
  title,
  children,
  dark = false,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden border ${
        dark ? "border-white/15 bg-[#0c0d10]" : "border-[#0c0d10] bg-white"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between border-b px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
          dark ? "border-white/15 text-white/50" : "border-[#0c0d10] text-[#6b6f76]"
        }`}
      >
        <span>{title}</span>
        <span className="flex gap-1">
          <span className={`h-2 w-2 ${dark ? "bg-white/30" : "bg-[#0c0d10]/30"}`} />
          <span className={`h-2 w-2 ${dark ? "bg-white/30" : "bg-[#0c0d10]/30"}`} />
          <span className="h-2 w-2 bg-[#1a8fe3]" />
        </span>
      </div>
      {children}
    </div>
  );
}

/** Small blinking square "live" indicator */
export function StatusDot({ className = "bg-[#1a8fe3]" }: { className?: string }) {
  return <span className={`inline-block h-2 w-2 animate-pulse ${className}`} />;
}

/** Inner page header: paper background, huge type, mono path line */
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
    <section className="relative isolate overflow-hidden border-b border-[#0c0d10] bg-[#f5f4f0]">
      <GridBg />

      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

        <div
          className={`grid gap-10 ${image ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end" : ""}`}
        >
          <div>
            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl lg:text-[84px]">
              <Highlight text={title} />
            </h1>
            {text && (
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#3d4047]">{text}</p>
            )}
            {children}
          </div>

          {image && (
            <div className="hidden border border-[#0c0d10] bg-white p-2 lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
