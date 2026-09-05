import type { ReactNode } from "react";
import { Reveal } from "./Motion";
import { Skyline } from "./Skyline";

interface SectionProps {
  id: string;
  /** Which alternating band this section paints — "band-a" (night) or "band-b" (day). */
  band: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function Section({ id, band, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} className={`${band} relative overflow-hidden`}>
      {/* The skyline rises into the content on purpose — it is faint enough
          that text stays fully legible over the rooftops. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 text-fg opacity-60 sm:h-44" aria-hidden>
        <Skyline className="h-full w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-4xl px-5 pt-12 pb-14 sm:px-10 sm:pt-14 lg:pt-16 lg:pb-16">
        <Reveal>
          <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-signal uppercase">{label}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
