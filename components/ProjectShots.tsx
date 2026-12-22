"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioProject } from "@/data/portfolio";

/** Screenshots in one frame, with their captions as the controls. */
export default function ProjectShots({ title, shots }: { title: string; shots: PortfolioProject["shots"] }) {
  const [index, setIndex] = useState(0);
  const shot = shots[index];
  return (
    <section className="project-shots" data-many={shots.length > 1 || undefined} aria-label={`${title} screenshots`}>
      <div className="shot-frame">
        <div className="shot-bar" aria-hidden="true">
          <span /><span /><span />
          <p className="label">{title}</p>
        </div>
        <div className="shot-image" style={{ aspectRatio: `${shots[0].width} / ${shots[0].height}` }}>
          <Image key={shot.src} src={shot.src} fill sizes="(max-width: 1099px) 100vw, 70vw" quality={85} priority alt={shot.caption} />
        </div>
      </div>
      {shots.length > 1 ? (
        <ul className="shot-list">
          {shots.map((s, i) => (
            <li key={s.src}>
              <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{s.caption}</button>
            </li>
          ))}
        </ul>
      ) : <p className="shot-caption">{shot.caption}</p>}
    </section>
  );
}
