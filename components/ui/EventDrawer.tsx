"use client";

import Image from "next/image";
import { useInView } from "framer-motion";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { PortfolioEvent } from "@/data/portfolio";

/** Event photos filed upright in a drawer. The ones in front of the chosen print tip forward onto the table. */
export default function EventDrawer({ items }: { items: PortfolioEvent[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const opened = useInView(stage, { once: true, amount: 0.35 });
  const [[active, previous], setSelection] = useState([0, items.length]);
  // Every print lies flat until the drawer scrolls into view, then they stand up in turn.
  const front = opened ? active : items.length;

  const select = (index: number) =>
    setSelection(([current, before]) => (index === current ? [current, before] : [index, current]));

  const browse = (event: PointerEvent<HTMLDivElement>) => {
    const touch = event.pointerType === "touch";
    if (touch && Math.abs(event.movementX) <= Math.abs(event.movementY)) return;
    const box = event.currentTarget.getBoundingClientRect();
    const across = Math.min(0.999, Math.max(0, (event.clientX - box.left) / box.width));
    select(Math.floor(across * items.length));
    if (!touch) event.currentTarget.style.setProperty("--look", `${(0.5 - across) * 14}deg`);
  };

  return (
    <div className="event-drawer">
      <div className="event-notes">
        {items.map((item, index) => (
          <article key={item.num} className="event-note" data-active={index === active} aria-hidden={index !== active}>
            <p className="label">{item.role}</p>
            <h3>{item.name}</h3>
            <p className="event-text">{item.description}</p>
            <dl>
              <div><dt className="label">Where</dt><dd>{item.location}</dd></div>
              <div><dt className="label">Year</dt><dd>{item.date}</dd></div>
            </dl>
          </article>
        ))}
      </div>

      <div className="event-browse">
        <div
          ref={stage}
          className="event-stage"
          onPointerMove={browse}
          onPointerLeave={(event) => event.currentTarget.style.setProperty("--look", "0deg")}
        >
          <div className="event-scene">
            <div className="event-floor" />
            {items.map((item, index) => {
              const down = index < front;
              // Falling runs front to back, standing up runs back to front.
              const turn = down ? index - previous : previous - 1 - index;
              return (
                <div
                  key={item.num}
                  className="event-print"
                  data-down={down}
                  style={{ "--i": index, "--n": items.length, transitionDelay: `${Math.max(0, turn) * 60}ms` } as CSSProperties}
                >
                  <span className="event-tab" aria-hidden="true">{item.num}</span>
                  <div className="event-face">
                    <Image
                      src={item.image}
                      alt={index === active ? `Group photo from ${item.name}` : ""}
                      fill
                      sizes="(max-width: 1023px) 78vw, 640px"
                    />
                  </div>
                  <div className="event-face event-back" aria-hidden="true">
                    <span>{item.name}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="event-index" role="group" aria-label="Choose an event">
          {items.map((item, index) => (
            <button
              key={item.num}
              type="button"
              aria-label={item.name}
              aria-pressed={index === active}
              onPointerEnter={(event) => event.pointerType === "mouse" && select(index)}
              onFocus={() => select(index)}
              onClick={() => select(index)}
            >
              <span>{item.num}</span>
              <span className="event-name">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
