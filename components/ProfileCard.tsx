"use client";

import Image from "next/image";
import { projects } from "@/data/portfolio";
import { useAnimationPlayback } from "@/lib/use-animation-playback";

const aiProjects = projects.filter((project) => !["Web Development", "Systems"].includes(project.field)).length;

const stats = [
  { label: "Developers reached", value: "15,000+" },
  { label: "AI projects", value: String(aiProjects) },
  { label: "Hackathons led", value: "3+" },
  { label: "Class of", value: "MSIT '27" },
];

function RotatingStamp() {
  const playbackRef = useAnimationPlayback<HTMLDivElement>();
  return (
    <div ref={playbackRef} className="rotating-stamp profile-stamp" data-paused="true" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="49" fill="var(--bg)" stroke="var(--border)" />
        <path id="stampPath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" fill="none" />
        <text className="profile-stamp-text">
          <textPath href="#stampPath" textLength="222">AI · ML ENGINEER · NEW DELHI ·</textPath>
        </text>
        <circle cx="50" cy="50" r="13" fill="var(--text)" />
        <text x="50" y="54.5" textAnchor="middle" className="profile-stamp-mark">SV</text>
      </svg>
    </div>
  );
}

/** Portrait, availability and four numbers. Shared by the home and about pages. */
export default function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="profile-portrait-wrap">
        <RotatingStamp />
        <div className="profile-portrait">
          <Image src="/my_pics/DSC02945.JPG" fill sizes="(max-width: 767px) 90vw, 400px" quality={85} alt="Sanidhya Vats" />
          <p className="profile-status"><span aria-hidden="true" />Available for AI and ML roles</p>
        </div>
      </div>
      <dl className="profile-stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="label">{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
