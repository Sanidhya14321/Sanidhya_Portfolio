"use client";

import ProfileCard from "@/components/ProfileCard";
import CapsuleLink from "@/components/ui/CapsuleLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AboutSection() {
  const data = portfolioData;
  const [activeTab, setActiveTab] = useState<"narrative" | "pillars" | "leadership">("narrative");

  return (
    <section
      id="about"
      style={{
        background: "transparent",
        width: "100%",
        position: "relative",
      }}
    >
      <SectionHeader title="About" label="Who I am and how I work" drift />

      {/* ── 3. Proportional 2-Column Blueprint Grid ── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-[minmax(320px,440px)_1fr]"
        style={{
          gap: 0,
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* ── LEFT COLUMN: Natural 4:5 Portrait Frame + 4-Cell Stats ── */}
        <div
          style={{
            borderRight: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "clamp(1.2rem, 2.2vw, 1.8rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "1.2rem",
            background: "rgba(26, 26, 26, 0.015)",
          }}
        >
          <ProfileCard />
        </div>

        {/* ── RIGHT COLUMN: Kinetic Typography & 3-Mode Blueprint Switcher ── */}
        <div
          style={{
            padding: "clamp(1.2rem, 2.5vw, 2.2rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "1.2rem",
          }}
        >
          <div>
            {/* Minimalist 2D Architectural Tab Switcher */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.25rem",
                background: "rgba(26, 26, 26, 0.05)",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                marginBottom: "1.2rem",
                width: "fit-content",
                maxWidth: "100%",
                flexWrap: "wrap",
              }}
            >
              {[
                { id: "narrative", label: "My story" },
                { id: "pillars", label: "What I do" },
                { id: "leadership", label: "Study and community" },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as "narrative" | "pillars" | "leadership")}
                    style={{
                      position: "relative",
                      border: "none",
                      background: "transparent",
                      padding: "0.4rem 0.8rem",
                      borderRadius: "6px",
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: "clamp(0.72rem, 1vw, 0.82rem)",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: isActive ? "var(--bg)" : "var(--text)",
                      cursor: "pointer",
                      transition: "color 0.25s ease",
                      zIndex: 1,
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="aboutSectionTab"
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "var(--text)",
                          borderRadius: "6px",
                          zIndex: -1,
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 2D Tab Panels */}
            <AnimatePresence mode="wait">
              {activeTab === "narrative" && (
                <motion.div
                  key="panel-narrative"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 900,
                      fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)",
                      textTransform: "uppercase",
                      letterSpacing: "-0.015em",
                      lineHeight: 1.05,
                      color: "var(--text)",
                      marginBottom: "0.8rem",
                    }}
                  >
                    I build AI tools you can check
                  </h3>

                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(1rem, 1.25vw, 1.15rem)",
                      maxWidth: "65ch",
                      lineHeight: 1.65,
                      color: "var(--text)",
                      opacity: 0.9,
                      marginBottom: "1rem",
                    }}
                  >
                    {data.about.narrative}
                  </p>

                </motion.div>
              )}

              {activeTab === "pillars" && (
                <motion.div
                  key="panel-pillars"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                    gap: "0.6rem",
                  }}
                >
                  {data.pillars.map((item) => (
                    <div key={item.title} className="pillar" style={{ border: "1px solid var(--border)", borderRadius: "5px" }}>
                      <h4 className="pillar-title" style={{ marginTop: 0 }}>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "leadership" && (
                <motion.div
                  key="panel-leadership"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
                  style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
                >
                  {/* Education Tile */}
                  <div
                    style={{
                      padding: "0.85rem 1rem",
                      background: "rgba(26, 26, 26, 0.03)",
                      border: "1px solid var(--border)",
                      borderRadius: "5px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
                      <span className="label" style={{ fontWeight: 700, color: "var(--text)" }}>Education</span>
                      <span className="label">{data.education.period}</span>
                    </div>
                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "1.15rem",
                        textTransform: "uppercase",
                        color: "var(--text)",
                        lineHeight: 1.1,
                      }}
                    >
                      {data.education.institution}
                    </h4>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                      {data.education.degree}
                    </p>
                  </div>

                  {/* Leadership Achievements */}
                  <div
                    style={{
                      padding: "0.85rem 1rem",
                      background: "rgba(26, 26, 26, 0.03)",
                      border: "1px solid var(--border)",
                      borderRadius: "5px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
                      <span className="label" style={{ fontWeight: 700, color: "var(--text)" }}>Community</span>
                      <span className="label">2023 to present</span>
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      {data.achievements.map((ach, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.45rem",
                            fontFamily: "var(--font-body)",
                            fontSize: "0.95rem",
                            color: "var(--text)",
                            lineHeight: 1.35,
                          }}
                        >
                          <span style={{ color: "var(--text)", fontWeight: 900 }}>✦</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Action Strip: Explore Full Dossier Button + Social Coordinates ── */}
          <div
            style={{
              paddingTop: "0.9rem",
              borderTop: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <CapsuleLink href="/about" dir="left" small>More about me</CapsuleLink>

            {/* Minimalist Social Links */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <a
                href={data.social.github}
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{
                  fontSize: "0.72rem",
                  padding: "0.3rem 0.5rem",
                }}
              >
                GITHUB ↗
              </a>
              <span style={{ color: "var(--border)" }}>/</span>
              <a
                href={data.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{
                  fontSize: "0.72rem",
                  padding: "0.3rem 0.5rem",
                }}
              >
                LINKEDIN ↗
              </a>
              <span style={{ color: "var(--border)" }}>/</span>
              <a
                href={`mailto:${data.email}`}
                className="nav-link"
                style={{
                  fontSize: "0.72rem",
                  padding: "0.3rem 0.5rem",
                }}
              >
                EMAIL ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
