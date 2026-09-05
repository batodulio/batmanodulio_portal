import { Section } from "../components/Section";
import { Stagger, Row } from "../components/Motion";
import { ArrowUpRight } from "../components/Icons";
import { passionProjects, type PassionProject } from "../data/profile";

function ProjectPanel({ project }: { project: PassionProject }) {
  return (
    <div className="panel flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <img
          src={`${import.meta.env.BASE_URL}${project.logo}`}
          alt={`${project.name} logo`}
          className="h-11 w-11 shrink-0 rounded-full border border-rule bg-white object-cover"
        />
        <h3 className="font-display text-xl font-bold tracking-tight text-fg">{project.name}</h3>
      </div>

      <p className="mt-4 text-[15px] font-medium text-fg">{project.tagline}</p>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{project.description}</p>

      <p className="mt-4 text-[13px] text-muted">{project.tech.join(" · ")}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="fill-signal inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
        >
          {project.liveLabel}
          <ArrowUpRight className="w-3.5 shrink-0" />
        </a>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rule px-5 py-2.5 font-display text-[13px] font-semibold text-fg transition-colors hover:border-signal hover:text-signal"
          >
            GitHub
            <ArrowUpRight className="w-3.5 shrink-0" />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      band="band-b"
      label="03 · Passion Projects"
      title="Finding my purpose through technology."
    >
      <Stagger className="grid gap-5 sm:grid-cols-2" gap={0.12}>
        {passionProjects.map((project) => (
          <Row key={project.name} className="h-full">
            <ProjectPanel project={project} />
          </Row>
        ))}
      </Stagger>
    </Section>
  );
}
