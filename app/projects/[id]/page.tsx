import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Figure from "@/components/figures/Figure";
import ProjectShots from "@/components/ProjectShots";
import CapsuleLink from "@/components/ui/CapsuleLink";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

// Unknown project URLs should return a real 404 before streaming begins.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found", robots: { index: false } };
  return pageMetadata(`${project.title} — Sanidhya Vats`, project.description, `/projects/${id}`);
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="project-page">
      <header className="project-header">
        <div className="project-intro">
          <Link href="/works" data-transition-dir="left" className="label project-back">← All works</Link>
          <h1 className="display project-title">{project.title}</h1>
          <p className="project-lead">{project.description}</p>
          <div className="hero-actions">
            {project.demo && <CapsuleLink href={project.demo} solid small>Open live site</CapsuleLink>}
            <CapsuleLink href={project.github} small>View source</CapsuleLink>
          </div>
        </div>
        <Figure name={project.figure} play />
      </header>

      <dl className="project-facts">
        <div><dt className="label">Field</dt><dd>{project.field}</dd></div>
        {project.status && <div><dt className="label">Status</dt><dd>{project.status}</dd></div>}
        <div><dt className="label">Built with</dt><dd>{project.tech.join(", ")}</dd></div>
      </dl>

      {project.shots.length > 0 && <ProjectShots title={project.title} shots={project.shots} />}

      <section className="project-how">
        <h2 className="display">How it works</h2>
        <p>{project.howItWorks}</p>
      </section>

      <ul className="project-points">
        {project.highlights.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>

      <Link href={`/projects/${nextProject.id}`} data-transition-dir="right" className="project-next">
        <div>
          <span className="label">Next project</span>
          <h2 className="display">{nextProject.title}</h2>
        </div>
        <Figure name={nextProject.figure} />
      </Link>
    </div>
  );
}
