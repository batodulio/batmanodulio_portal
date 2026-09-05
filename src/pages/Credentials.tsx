import type { ComponentType, ReactNode } from "react";
import { Section } from "../components/Section";
import { Reveal, Stagger, Row } from "../components/Motion";
import { ArrowUpRight, Award, Mic, GraduationCap, Cloud, Target, Workflow } from "../components/Icons";
import { certifications, ceoAward, honors, education, speaking } from "../data/profile";

type Icon = ComponentType<{ className?: string }>;

function Heading({ icon: Icon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-signal uppercase">
      <Icon className="w-4 shrink-0" />
      {children}
    </h3>
  );
}

/** Picks the mark that matches what the certification is actually about. */
function certIcon(cert: string): Icon {
  if (/azure|microsoft/i.test(cert) && !/educator/i.test(cert)) return Cloud;
  if (/api|postman/i.test(cert)) return Workflow;
  if (/educator/i.test(cert)) return GraduationCap;
  return Target;
}

export default function Credentials() {
  return (
    <Section id="credentials" band="band-a" label="02 · Credentials" title="Certifications, honors and education.">
      <div className="space-y-10">
        {/* The one thing worth a full-width highlight */}
        <Reveal>
          <div className="fill-signal rounded-panel px-5 py-5 sm:px-8">
            <p className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase opacity-70">
              Featured Recognition
            </p>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">{ceoAward.title}</h3>
            <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed opacity-85">{ceoAward.detail}</p>
          </div>
        </Reveal>

        <div>
          <Heading icon={Award}>Certifications</Heading>
          <Stagger className="mt-4 grid gap-x-10 border-t border-rule sm:grid-cols-2" gap={0.05}>
            {certifications.map((cert) => {
              const CertIcon = certIcon(cert);
              return (
                <Row
                  key={cert}
                  className="flex items-center gap-3 border-b border-rule py-3 text-[14px] text-fg"
                >
                  <CertIcon className="w-4 shrink-0 text-signal" />
                  {cert}
                </Row>
              );
            })}
          </Stagger>
        </div>

        <Reveal className="grid gap-8 sm:grid-cols-2">
          <div>
            <Heading icon={Award}>Honors &amp; Awards</Heading>
            <ul className="mt-4 space-y-2.5">
              {honors.map((honor) => (
                <li key={honor} className="flex gap-3 text-[14px] text-fg">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                  {honor}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading icon={GraduationCap}>Education</Heading>
            <h4 className="mt-4 font-display text-lg font-bold text-fg">{education.school}</h4>
            <p className="mt-0.5 text-[14px] text-muted">
              {education.degree} · {education.period}
            </p>
            <ul className="mt-3 space-y-2.5">
              {education.notes.map((note) => (
                <li key={note} className="flex gap-3 text-[14px] text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div>
          <Heading icon={Mic}>Speaking Engagements</Heading>
          <Stagger className="mt-4 border-t border-rule">
            {speaking.map((talk) => (
              <Row key={talk.url} className="border-b border-rule py-4">
                <div className="flex items-center gap-2.5">
                  <Mic className="w-4 shrink-0 text-signal" />
                  <h4 className="font-display text-[15px] font-semibold text-fg">{talk.role}</h4>
                </div>
                <p className="mt-1 text-[13px] text-muted">{talk.event}</p>
                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">{talk.detail}</p>
                <a
                  href={talk.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-signal transition-opacity hover:opacity-75"
                >
                  View on LinkedIn
                  <ArrowUpRight className="w-3.5" />
                </a>
              </Row>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
