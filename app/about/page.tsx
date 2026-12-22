import { portfolioData, projects } from "@/data/portfolio";
import CapsuleLink from "@/components/ui/CapsuleLink";
import ProfileCard from "@/components/ProfileCard";
import ExperienceSection from "@/components/sections/ExperienceSection";
import PillarsSection from "@/components/sections/PillarsSection";
import SkillsSection from "@/components/sections/SkillsSection";

export default function AboutPage() {
  const data = portfolioData;

  return (
    <div style={{ background: "transparent", minHeight: "100svh", paddingTop: "var(--nav-height)" }}>
      <header style={{ borderBottom: "1px solid var(--border)", padding: "clamp(2rem, 5vw, 4rem) var(--gutter) clamp(1rem, 2vw, 1.5rem)" }}>
        <h1 className="display" style={{ fontSize: "min(17vw, 15rem)", letterSpacing: "-0.03em" }}>About me</h1>
      </header>

      {/* ── 3. Dual Blueprint Profile Dossier (Zero Blank Space, Perfectly Aligned) ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Left Column: Portrait & 4 Stats Matching Main Section */}
        <div
          style={{
            borderRight: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "clamp(1.5rem, 3vw, 2.5rem) clamp(1.2rem, 3vw, 2.5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            gap: "1.2rem",
            background: "rgba(26, 26, 26, 0.015)",
          }}
        >
          <ProfileCard />
        </div>

        {/* Right Column: Executive Narrative & Manifesto (Tight, natural spacing) */}
        <div
          style={{
            padding: "clamp(1.5rem, 3vw, 2.5rem) clamp(1.2rem, 3vw, 2.5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            gap: "1.2rem",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                fontSize: "clamp(1.9rem, 3.6vw, 3.4rem)",
                textTransform: "uppercase",
                letterSpacing: "-0.015em",
                lineHeight: 1.05,
                color: "var(--text)",
                marginTop: "0.4rem",
                marginBottom: "1rem",
              }}
            >
              I build AI tools you can check
            </h2>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(1rem, 1.35vw, 1.2rem)",
                maxWidth: "65ch",
                lineHeight: 1.7,
                color: "var(--text)",
                opacity: 0.9,
                marginBottom: "1.2rem",
              }}
            >
              {data.about.narrative}
            </p>

          </div>

          {/* Action Strip Matching Main Section */}
          <div
            style={{
              paddingTop: "1rem",
              borderTop: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <CapsuleLink href={`mailto:${data.email}`} solid small>Email me</CapsuleLink>

            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <a
                href={data.social.github}
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{ fontSize: "0.78rem", padding: "0.35rem 0.6rem" }}
              >
                GITHUB ↗
              </a>
              <span style={{ color: "var(--border)" }}>/</span>
              <a
                href={data.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="nav-link"
                style={{ fontSize: "0.78rem", padding: "0.35rem 0.6rem" }}
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <PillarsSection />

      {/* ── 5. Experience Section (100% Identical to Main Page) ── */}
      <ExperienceSection />

      {/* ── 6. Skills Section (100% Identical to Main Page) ── */}
      <SkillsSection />

      {/* ── 7. Academic Credentials & Honors ── */}
      <section
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "clamp(2.5rem, 5vw, 4rem) clamp(1.2rem, 3vw, 2.5rem)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(2rem, 4vw, 3.5rem)",
          }}
        >
          {/* Education Block */}
          <div
            style={{
              padding: "1.5rem 1.8rem",
              background: "rgba(26, 26, 26, 0.025)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
              <span className="label" style={{ fontWeight: 700, color: "var(--text)" }}>Education</span>
              <span className="label">{data.education.period}</span>
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                textTransform: "uppercase",
                color: "var(--text)",
                lineHeight: 1.05,
                marginBottom: "0.4rem",
              }}
            >
              {data.education.institution}
            </h3>

            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              {data.education.degree}
            </p>

            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {data.education.achievements.map((item, idx) => (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--text)",
                  }}
                >
                  <span style={{ color: "var(--text)", fontWeight: 900 }}>✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Honors & Hackathon Leadership */}
          <div
            style={{
              padding: "1.5rem 1.8rem",
              background: "rgba(26, 26, 26, 0.025)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
              <span className="label" style={{ fontWeight: 700, color: "var(--text)" }}>Community</span>
              <span className="label">2023 to present</span>
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 900,
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                textTransform: "uppercase",
                color: "var(--text)",
                lineHeight: 1.05,
                marginBottom: "1rem",
              }}
            >
              Mentoring and events
            </h3>

            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {data.achievements.map((ach, idx) => (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--text)",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: "var(--text)", fontWeight: 900 }}>✦</span>
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 8. Bottom Action Banner: Back to Works or Home ── */}
      <section
        style={{
          padding: "clamp(3rem, 6vw, 5rem) clamp(1.2rem, 3vw, 2.5rem)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "1.8rem",
          background: "transparent",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            color: "var(--text)",
            margin: 0,
            maxWidth: "900px",
          }}
        >
          Have something to build?
        </h2>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <CapsuleLink href={`mailto:${data.email}`} solid>Email me</CapsuleLink>
          <CapsuleLink href="/works" dir="up">See all {projects.length} projects</CapsuleLink>
        </div>
      </section>
    </div>
  );
}
