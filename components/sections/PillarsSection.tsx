import Figure from "@/components/figures/Figure";
import { portfolioData } from "@/data/portfolio";

export default function PillarsSection() {
  return (
    <section aria-label="What I work on" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="card-grid card-grid-4">
        {portfolioData.pillars.map((pillar) => (
          <div key={pillar.title} className="pillar">
            <Figure name={pillar.figure} />
            <h3 className="pillar-title">{pillar.title}</h3>
            <p>{pillar.desc}</p>
            <p className="label">{pillar.tech.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
