"use client";

import { type ReactNode, useRef } from "react";
import { motion, type MotionStyle, useScroll, useTransform } from "framer-motion";
import { useMediaQuery } from "@/lib/use-media-query";

/** Giant section title that always fits its container, over a ruled bar. */
export default function SectionHeader({ title, label, aside, drift = false }: {
  title: string;
  label: string;
  aside?: ReactNode;
  /** Slides a short title sideways with scroll. */
  drift?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-2vw", "2vw"]);

  return (
    <div ref={ref} className="section-header">
      <div className="section-title-wrap">
        <motion.h2
          className="section-title"
          style={{ "--chars": title.length, x: drift && !reducedMotion ? x : 0 } as MotionStyle}
        >
          {title}
        </motion.h2>
      </div>
      <div className="section-bar">
        <span className="label section-label">{label}</span>
        {aside && <span className="label">{aside}</span>}
      </div>
    </div>
  );
}
