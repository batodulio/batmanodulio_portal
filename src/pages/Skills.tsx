import type { ComponentType } from "react";
import { Section } from "../components/Section";
import { Stagger, Row } from "../components/Motion";
import { Target, Cloud, Workflow, Shield } from "../components/Icons";
import { topSkills, skillGroups } from "../data/profile";

const GROUP_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "Product & Delivery": Target,
  "Cloud & Platform": Cloud,
  "Data & APIs": Workflow,
  "Governance & Operations": Shield,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      band="band-a"
      label="04 · Skills"
      title="Skills and technical range."
      intro={`Most called on for ${topSkills.join(", ")}.`}
    >
      <Stagger className="border-t border-rule" gap={0.09}>
        {skillGroups.map((group) => {
          const Icon = GROUP_ICONS[group.title] ?? Target;
          return (
            <Row key={group.title} className="border-b border-rule py-4 sm:flex sm:gap-10">
              <h3 className="flex items-center gap-2.5 font-display text-[15px] font-semibold text-fg sm:w-52 sm:shrink-0">
                <Icon className="w-4.5 shrink-0 text-signal" />
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2 sm:mt-0">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-rule px-3 py-1 text-[13px] text-muted">
                    {skill}
                  </span>
                ))}
              </div>
            </Row>
          );
        })}
      </Stagger>
    </Section>
  );
}
