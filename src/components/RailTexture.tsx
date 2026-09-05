import { AnimatePresence, motion } from "framer-motion";

/** A distinct drifting shape per section, swapped as the reader moves. */
const TEXTURES: Record<string, string> = {
  home: "tex-dots",
  experience: "tex-squares",
  credentials: "tex-circles",
  projects: "tex-hexagons",
  skills: "tex-infinity",
  research: "tex-triangles",
};

export function RailTexture({ active }: { active: string }) {
  const texture = TEXTURES[active] ?? TEXTURES.home;

  return (
    <div className="tex-fade relative h-[6.6rem] overflow-hidden" aria-hidden>
      <AnimatePresence mode="wait">
        <motion.div
          key={texture}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-0"
        >
          <div className={`tex-shape ${texture}`} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
