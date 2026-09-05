import { Section } from "../components/Section";
import { Stagger, Row } from "../components/Motion";
import { publications } from "../data/profile";

export default function Research() {
  return (
    <Section
      id="research"
      band="band-b"
      label="05 · Research"
      title="Published work."
      intro="Deep-learning research on accent recognition for Philippine languages, and a web platform for medicinal plants."
    >
      <Stagger className="border-t border-rule" gap={0.08}>
        {publications.map((publication) => (
          <Row key={publication.title} className="border-b border-rule py-4 sm:flex sm:gap-10">
            <p className="font-display text-[11px] font-semibold tracking-[0.16em] text-signal uppercase sm:w-52 sm:shrink-0 sm:pt-1">
              {publication.tag}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-fg sm:mt-0">{publication.title}</p>
          </Row>
        ))}
      </Stagger>
    </Section>
  );
}
