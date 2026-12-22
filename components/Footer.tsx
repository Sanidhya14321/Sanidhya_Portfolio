"use client";

import Link from "next/link";
import Marquee from "@/components/ui/Marquee";
import { portfolioData } from "@/data/portfolio";

const socialLinks = [
  { label: "GITHUB", href: portfolioData.social.github },
  { label: "LINKEDIN", href: portfolioData.social.linkedin },
  { label: "EMAIL", href: `mailto:${portfolioData.social.email}` },
];

const navLinks = [
  { label: "HOME", href: "/", dir: "down" },
  { label: "WORKS", href: "/works", dir: "up" },
  { label: "ABOUT", href: "/about", dir: "left" },
  { label: "RESUME", href: "/resume", dir: "right" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer
      style={{
        background: "transparent",
        borderTop: "1px solid var(--border)",
        width: "100%",
      }}
    >
      {/* ── Follow & Navigation Columns ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Follow Column */}
        <div
          style={{
            borderRight: "1px solid var(--border)",
            padding: "clamp(2rem, 4vw, 3.5rem) var(--gutter)",
          }}
        >
          <p className="label" style={{ marginBottom: "1.2rem", letterSpacing: "0.1em" }}>Find me</p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", padding: 0 }}>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation Column */}
        <div style={{ padding: "clamp(2rem, 4vw, 3.5rem) var(--gutter)" }}>
          <p className="label" style={{ marginBottom: "1.2rem", letterSpacing: "0.1em" }}>Pages</p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  data-transition-dir={link.dir}
                  className="footer-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Signature Capsule Back To Top Button ── */}
      <div
        style={{
          width: "100%",
          padding: "clamp(3.5rem, 6vw, 5.5rem) 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <button type="button" onClick={scrollToTop} className="capsule">Back to top</button>
      </div>

      {/* ── Giant Dark CTA Marquee ── */}
      <a
        href={`mailto:${portfolioData.social.email}`}
        aria-label="Let's talk. Email Sanidhya."
        style={{
          display: "block",
          background: "var(--bg-dark)",
          color: "var(--text-cream)",
          textDecoration: "none",
          overflow: "hidden",
          padding: "clamp(2rem, 4vw, 3.5rem) 0",
        }}
      >
        <Marquee
          items={Array(6).fill("LET'S TALK")}
          speed={18}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(4.5rem, 14vw, 14rem)",
            letterSpacing: "-0.03em",
            lineHeight: 0.9,
          }}
        />
      </a>

      {/* ── Bottom Metadata Bar ── */}
      <div
        style={{
          padding: "1.2rem var(--gutter)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          background: "var(--bg-dark)",
          borderTop: "1px solid rgba(232,228,220,0.1)",
        }}
      >
        <span
          className="label"
          style={{ color: "rgba(232,228,220,0.75)", letterSpacing: "0.08em" }}
        >
          New Delhi, India
        </span>
        <span
          className="label"
          style={{ color: "rgba(232,228,220,0.75)", letterSpacing: "0.08em" }}
        >
          © {year} Sanidhya Vats
        </span>
      </div>
    </footer>
  );
}
