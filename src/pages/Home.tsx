import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Linkedin } from "../components/Icons";
import { BatSignal } from "../components/BatSignal";
import { Skyline } from "../components/Skyline";
import { profile, pillars } from "../data/profile";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Home() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The skyline drifts up a little slower than the page, for depth.
  const skylineY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  return (
    <section id="home" ref={ref} className="band-a relative overflow-hidden">
      <motion.div
        style={reduce ? undefined : { y: skylineY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 text-fg sm:h-52"
        aria-hidden
      >
        <Skyline className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-4xl px-5 pt-12 pb-20 sm:px-10 sm:pt-14 lg:pt-16 lg:pb-24">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <div className="flex flex-col items-center text-center">
            {/* Lit by the signal thrown up behind the portrait */}
            <motion.div variants={item} className="relative isolate w-fit">
              <BatSignal />
              <div className="flashlight-photo relative h-28 w-28 overflow-hidden rounded-full sm:h-32 sm:w-32">
                <img
                  src={`${import.meta.env.BASE_URL}batman-photo-formal.jpg`}
                  alt="Portrait of Batman Odulio"
                  className="h-full w-full object-cover"
                />
                <span className="flashlight-shade" aria-hidden />
              </div>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-signal uppercase sm:text-6xl"
            >
              Batman Odulio
            </motion.h1>

            <motion.p variants={item} className="mt-3 font-display text-base font-semibold text-fg sm:text-lg">
              IT Product Manager · Technology Leader · Full Stack Engineer
            </motion.p>

            <motion.p variants={item} className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              I connect <span className="font-semibold text-fg">people, process, and technology</span> to make complex
              operations work better, from {profile.location} to global supply chains.
            </motion.p>

            <motion.p variants={item} className="mt-2 text-[15px] text-muted italic">
              {profile.batLine}
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#experience"
                className="fill-signal group inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                Explore the Work
                <ArrowUpRight className="w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-rule px-6 py-3 font-display text-sm font-semibold text-fg transition-colors hover:border-signal hover:text-signal"
              >
                <Linkedin className="w-4" />
                Connect on LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Three identities, as a plain list rather than three cards */}
          <motion.div variants={item} className="mt-10 border-t border-rule">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="border-b border-rule py-4 sm:flex sm:gap-10">
                <div className="sm:w-52 sm:shrink-0">
                  <p className="font-display text-[11px] font-semibold tracking-[0.16em] text-signal uppercase">
                    {pillar.kicker}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-fg">{pillar.title}</h3>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted sm:mt-0">{pillar.body}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
