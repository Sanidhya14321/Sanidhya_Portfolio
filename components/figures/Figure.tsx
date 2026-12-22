"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";
import type { FigureName } from "@/data/portfolio";

// The figures share one lazy chunk, so they never delay first paint.
const FigureView = dynamic(() => import("./FigureView"), { ssr: false });

/**
 * An isometric line drawing that answers the pointer. It is decoration beside
 * text that already names the subject, so assistive tech skips it. Touch
 * screens have no hover, so there it plays by itself while on screen.
 */
export default function Figure({ name, play = false, className }: { name: FigureName; play?: boolean; className?: string }) {
  const noHover = useMediaQuery("(hover: none)");
  return (
    <div className={cn("figure", className)} data-figure={name} aria-hidden="true">
      <FigureView name={name} play={play || noHover} />
    </div>
  );
}
