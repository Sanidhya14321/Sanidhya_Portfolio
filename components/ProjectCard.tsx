"use client";

import Link from "next/link";
import { useState } from "react";
import Figure from "@/components/figures/Figure";
import type { PortfolioProject } from "@/data/portfolio";

/** The figure plays when any part of the card is hovered or focused, and hands over to the pointer on contact. */
export default function ProjectCard({ project }: { project: PortfolioProject }) {
  const [active, setActive] = useState(false);
  return (
    <Link
      href={`/projects/${project.id}`}
      data-transition-dir="right"
      className="project-card"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <Figure name={project.figure} play={active} />
      <div className="project-card-body">
        <p className="label project-card-meta">
          <span>{project.field}</span>
          {project.status && <span>{project.status}</span>}
        </p>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-text">{project.description}</p>
        <p className="label project-card-tech">{project.tech.slice(0, 4).join(", ")}</p>
      </div>
    </Link>
  );
}
