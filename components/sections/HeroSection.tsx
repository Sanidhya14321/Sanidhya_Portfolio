"use client";

import Image from "next/image";

import Figure from "@/components/figures/Figure";
import CapsuleLink from "@/components/ui/CapsuleLink";
import { useIntroReady } from "@/lib/intro-ready";
import { usePageTransition } from "@/components/ui/StaggeredColorTransition";
import { useMediaQuery } from "@/lib/use-media-query";
import { portfolioData } from "@/data/portfolio";
import { useRef } from "react";
import { motion, type MotionValue, useScroll, useTransform, useSpring, useAnimationControls } from "framer-motion";

function HeroChar({
  char,
  index,
  visible,
}: {
  char: string;
  index: number;
  visible: boolean;
}) {
  const controls = useAnimationControls();
  const isFlipping = useRef(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const handleMouseEnter = async () => {
    if (reducedMotion || isFlipping.current || char === " ") return;
    isFlipping.current = true;
    await controls.start({
      rotateY: 360,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    });
    controls.set({ rotateY: 0 });
    isFlipping.current = false;
  };

  return (
    <span
      aria-hidden="true"
      className={`hero-char${visible ? " visible" : ""}`}
      style={{
        display: "inline-block",
        transitionDelay: `${0.015 * index}s`,
        perspective: "1000px",
      }}
      onMouseEnter={handleMouseEnter}
    >
      <motion.span
        animate={controls}
        initial={{ rotateY: 0 }}
        style={{
          display: "inline-block",
          transformStyle: "preserve-3d",
          cursor: "default",
          userSelect: "none",
          transformOrigin: "center center",
        }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

function HeroName({ name, visible }: { name: string; visible: boolean }) {
  const chars = name.split("");
  return (
    <span
      role="text"
      aria-label={name}
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: 900,
        textTransform: "uppercase",
        letterSpacing: "-0.015em",
        lineHeight: 0.85,
        fontSize: "min(15.5vw, 17rem)",
        display: "block",
        overflow: "hidden",
        whiteSpace: "nowrap",
        width: "100%",
        textAlign: "center",
      }}
    >
      {chars.map((char, i) => (
        <HeroChar key={i} char={char} index={i} visible={visible} />
      ))}
    </span>
  );
}

/** The scene's headline. It is drawn in ink on the page and again in cream inside the picture. */
function SceneTitle({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const left = useTransform(progress, [0, 0.75], ["-15vw", "0vw"]);
  const right = useTransform(progress, [0, 0.75], ["15vw", "0vw"]);
  const labelLeft = useTransform(progress, [0, 0.75], ["-7vw", "0vw"]);
  const labelRight = useTransform(progress, [0, 0.75], ["7vw", "0vw"]);
  return (
    <div className="hero-scene-title">
      <p>
        <motion.span style={{ x: still ? 0 : labelLeft }}>Agents, LLMs &amp;&nbsp;</motion.span>
        <motion.span style={{ x: still ? 0 : labelRight }}>deep learning</motion.span>
      </p>
      <p className="display">
        <motion.span style={{ x: still ? 0 : left }}>An AI &amp; ML&nbsp;</motion.span>
        <motion.span style={{ x: still ? 0 : right }}>engineer</motion.span>
      </p>
    </div>
  );
}

export default function HeroSection() {
  const data = portfolioData;
  const introReady = useIntroReady();
  const { isTransitioning } = usePageTransition();
  const visible = introReady && !isTransitioning;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress inside the hero container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // One critically damped value drives the picture and the text, so they move
  // together and a mouse wheel's steps are smoothed out.
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.0005 });

  // The picture opens evenly from the centre and is full before the scene lets go.
  const clipPath = useTransform(progress, (p) => `inset(${50 * (1 - Math.min(1, Math.max(0, p / 0.9)))}%)`);

  return (
    <>
      {/* ── SECTION 1: Top Name Section ── */}
      <section id="home" className="hero">
        <div className="hero-figure">
          <Figure name="desk" play />
        </div>
        <h1 style={{ width: "100%" }}>
          <HeroName name={data.name} visible={visible} />
        </h1>
        <div className="hero-foot">
          <p>AI and machine learning engineer. I build agents, LLM systems grounded in real data, and the tests that show whether they work.</p>
          <div className="hero-actions">
            <CapsuleLink href="/works" dir="up" solid small>See my work</CapsuleLink>
            <CapsuleLink href={`mailto:${data.email}`} small>Email me</CapsuleLink>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Center Interactive Showcase Section (Text + Media) ── */}
      <div
        ref={containerRef}
        data-hero-scroll
        style={{
          position: "relative",
          height: "auto",
          minHeight: reducedMotion ? "auto" : "220svh",
          background: "transparent",
        }}
      >
        <section data-hero-scene className="hero-scene" style={{ position: reducedMotion ? "relative" : "sticky" }}>
          <SceneTitle progress={progress} still={reducedMotion} />
          <motion.div data-hero-media className="hero-scene-media" style={{ clipPath: reducedMotion ? "none" : clipPath }}>
            <Image src="/my_pics/DSC03737.JPG" fill sizes="100vw" quality={85} priority alt="Students working together around a laptop" />
            <div aria-hidden="true">
              <SceneTitle progress={progress} still={reducedMotion} />
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
}