import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../components/Section";
import { Stagger, Row } from "../components/Motion";
import { Chevron, ChevronMark } from "../components/Icons";
import { experience, type Role } from "../data/profile";

/** The role that best represents the work, opened by default. */
const FEATURED_ROLE = "Physical Distribution";

/* Marks rather than brand logos — a monogram, or the shape the name is built
   from. Swap in official artwork if you have the licence for it. */
const COMPANY_MARKS: Record<string, ReactNode> = {
  "Procter & Gamble": <span className="font-display text-[10px] font-extrabold">P&amp;G</span>,
  Chevron: <ChevronMark className="w-4.5" />,
  "National University Philippines": <span className="font-display text-[10px] font-extrabold">NU</span>,
};

/** Renders `**highlighted**` runs from the bullet text as emphasis. */
function Highlight({ text }: { text: string }): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-fg">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function RoleRow({ role, defaultOpen = false }: { role: Role; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-rule">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-6 py-4 text-left"
      >
        <div>
          <h4 className="font-display text-[15px] font-semibold text-fg">{role.title}</h4>
          <p className="mt-1 text-[13px] text-muted">
            {role.period}
            {role.location ? ` · ${role.location}` : ""}
          </p>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1 shrink-0 text-muted"
        >
          <Chevron className="w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 pb-5">
              {role.bullets.map((bullet) => (
                <li key={bullet.slice(0, 40)} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                  <span>
                    <Highlight text={bullet} />
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" band="band-b" label="01 · Experience" title="From engineer to product owner.">
      <div className="space-y-8">
        {experience.map((company) => (
          <Stagger key={company.name}>
            <Row>
              <div className="flex items-center justify-between gap-4 border-b-2 border-fg pb-2">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule text-signal">
                    {COMPANY_MARKS[company.name]}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-fg sm:text-xl">{company.name}</h3>
                </div>
                {company.tenure && <p className="shrink-0 text-[13px] text-muted">{company.tenure}</p>}
              </div>
            </Row>
            {company.roles.map((role) => (
              <Row key={role.title}>
                <RoleRow role={role} defaultOpen={role.title.includes(FEATURED_ROLE)} />
              </Row>
            ))}
          </Stagger>
        ))}
      </div>
    </Section>
  );
}
