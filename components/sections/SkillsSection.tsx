"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

function RevealBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.19,1,0.22,1) ${delay}s, transform 0.7s cubic-bezier(0.19,1,0.22,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function SkillsSection() {
  const skills = portfolioData.skills;
  const categories = Object.keys(skills);


  return (
    <section id="skills" style={{ background: "transparent", width: "100%", position: "relative" }}>
      <SectionHeader title="Skills" label="What I work with" drift />

      {/* Skills by category */}
      <div className="card-grid">
        {categories.map((cat, ci) => {
          const items = (skills as Record<string, { name: string }[]>)[cat];

          return (
            <div
              key={cat}
              style={{
                padding: "clamp(2rem, 3.5vw, 3rem) clamp(1.2rem, 3vw, 2.5rem)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <RevealBlock delay={ci * 0.05}>
                <div>
                  {/* Category Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "1.5rem",
                      paddingBottom: "0.8rem",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <h3
                      className="label"
                      style={{
                        color: "var(--text)",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        margin: 0,
                      }}
                    >
                      {cat}
                    </h3>
                  </div>

                  {/* Clean Skill Badges (No progress bars or percentages) */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                    }}
                  >
                    {items.map((skill) => (
                      <span
                        key={skill.name}
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "clamp(0.8rem, 1.1vw, 0.92rem)",
                          fontWeight: 500,
                          padding: "0.45rem 0.9rem",
                          borderRadius: "4px",
                          border: "1px solid var(--border)",
                          background: "rgba(26,26,26,0.03)",
                          color: "var(--text)",
                          display: "inline-block",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealBlock>
            </div>
          );
        })}
      </div>
    </section>
  );
}
