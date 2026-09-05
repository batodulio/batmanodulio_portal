import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Nav } from "./components/Nav";
import { useRail } from "./components/useRail";
import { Footer } from "./components/Footer";
import { House, Briefcase, Award, Layers, Grid, Book } from "./components/Icons";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Research from "./pages/Research";
import Skills from "./pages/Skills";
import Credentials from "./pages/Credentials";

export const SECTIONS: { id: string; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: "home", label: "Home", Icon: House },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "credentials", label: "Credentials", Icon: Award },
  { id: "projects", label: "Projects", Icon: Layers },
  { id: "skills", label: "Skills", Icon: Grid },
  { id: "research", label: "Research", Icon: Book },
];

/** Highlights whichever section currently sits near the top of the viewport. */
function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export default function App() {
  const active = useScrollSpy(SECTIONS.map((s) => s.id));
  const rail = useRail();
  const { scrollYProgress } = useScroll();
  // Springing the raw progress keeps the bar from twitching on fast scrolls.
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });

  return (
    // The rail publishes its width here so the sidebar and the content offset
    // stay in step through collapsing and dragging.
    <div className="min-h-dvh" style={{ "--rail": `${rail.width}px` } as CSSProperties}>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-signal"
        aria-hidden
      />
      <Nav active={active} rail={rail} />
      {/* Clears the fixed rail on desktop, and the bottom bar plus the home
          indicator on small screens. */}
      {/* Underscores are Tailwind's escape for the spaces calc() requires. */}
      <main
        className={`pb-[calc(5.5rem_+_env(safe-area-inset-bottom))] lg:pb-0 lg:pl-[var(--rail)] ${
          rail.dragging ? "" : "lg:transition-[padding] lg:duration-200 lg:ease-out"
        }`}
      >
        <Home />
        <Experience />
        <Credentials />
        <Projects />
        <Skills />
        <Research />
        <Footer />
      </main>
    </div>
  );
}
