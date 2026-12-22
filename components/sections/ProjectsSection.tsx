import { featuredProjects, projects } from "@/data/portfolio";
import CapsuleLink from "@/components/ui/CapsuleLink";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ProjectsSection() {
  return (
    <section id="projects">
      <SectionHeader title="Selected works" label="Recent projects" aside={`${featuredProjects.length} of ${projects.length} projects`} />
      <div className="card-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <div className="section-cta">
        <CapsuleLink href="/works" dir="up">See all {projects.length} projects</CapsuleLink>
      </div>
    </section>
  );
}
