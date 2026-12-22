"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import HoverImageReveal from "@/components/originkit/ui/hover-image-reveal";
import ProjectCard from "@/components/ProjectCard";

const filters = ["All", ...new Set(projects.map((project) => project.field))].map((label) => ({
  label,
  count: label === "All" ? projects.length : projects.filter((project) => project.field === label).length,
}));

export default function WorksPage() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const visible = projects.filter((project) => filter === "All" || project.field === filter);

  return (
    <div style={{ minHeight: "100svh", paddingTop: "var(--nav-height)" }}>
      <header className="works-header">
        <h1 className="display works-title">Works</h1>
        <div className="works-controls">
          <div className="works-filters" role="group" aria-label="Filter projects by field">
            {filters.map(({ label, count }) => (
              <button key={label} type="button" className="chip" aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label} <span>{count}</span>
              </button>
            ))}
          </div>
          <div className="works-filters" role="group" aria-label="Layout">
            {(["grid", "list"] as const).map((mode) => (
              <button key={mode} type="button" className="chip" aria-pressed={view === mode} onClick={() => setView(mode)}>{mode}</button>
            ))}
          </div>
        </div>
      </header>

      {view === "grid" ? (
        <motion.div data-project-grid layout className="card-grid" style={{ position: "relative" }}>
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                data-project-card
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, layout: { duration: 0.35 }, ease: [0.19, 1, 0.22, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <HoverImageReveal
          key={filter}
          items={visible.map((project) => ({
            text: project.title,
            image: project.shots[0] && { src: project.shots[0].src, alt: project.title },
            figure: project.figure,
            link: `/projects/${project.id}`,
            category: project.field,
          }))}
          dimColor="rgba(26, 26, 26, 0.22)"
          imageWidth={440}
          imageHeight={280}
          offsetX={180}
          offsetY={-30}
          followStrength={5}
          font={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(1.6rem, 3.8vw, 3.8rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
          }}
        />
      )}
    </div>
  );
}
