
import type { Section } from "@/data/sections";

type SectionCardProps = {
  section: Section;
};

export default function SectionCard({
  section,
}: SectionCardProps) {
  return (
    <a
      href={section.href}
      className="section-card"
      id={section.id}
    >
      <div className="card-top">
        <span className="card-icon">
          {section.icon}
        </span>

        <span className="card-count">
          {section.count}
        </span>
      </div>

      <div className="card-content">
        <h3>{section.title}</h3>

        <p>{section.description}</p>
      </div>

      <div className="card-bottom">
        <span>ОТКРЫТЬ РАЗДЕЛ</span>

        <span className="card-arrow">↗</span>
      </div>
    </a>
  );
}
