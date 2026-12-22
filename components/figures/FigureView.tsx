"use client";

import { Cabinet, Keyboard, Plug, Relay, Settle, Slow, Terminal } from "@lucasmarkes/hairline/react";
import { useEffect, useRef } from "react";
import type { FigureName } from "@/data/portfolio";
import { desk } from "./desk";
import { drawings } from "./drawings";
import { mount, type Drawing } from "./kit";

const own: Record<string, () => Drawing> = { desk, ...drawings };
const hairline = { cabinet: Cabinet, keyboard: Keyboard, plug: Plug, relay: Relay, settle: Settle, slow: Slow, terminal: Terminal };

function Own({ make, play }: { make: () => Drawing; play: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const figure = useRef<ReturnType<typeof mount>>(null);
  useEffect(() => {
    figure.current = mount(svg.current!, make);
    return () => figure.current?.destroy();
  }, [make]);
  useEffect(() => figure.current?.play(play), [make, play]);
  return <svg ref={svg} className="ink-figure" />;
}

export default function FigureView({ name, play }: { name: FigureName; play: boolean }) {
  if (name in own) return <Own make={own[name]} play={play} />;
  const Drawn = hairline[name as keyof typeof hairline];
  return <Drawn theme="light" intensity={0.7} play={play} />;
}
