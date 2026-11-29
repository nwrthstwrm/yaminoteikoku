
import Link from "next/link";
import type { GameClass } from "@/data/classes";

type ClassCardProps = {
  gameClass: GameClass;
};

export default function ClassCard({
  gameClass,
}: ClassCardProps) {
  return (
    <Link
      href={`/classes/${gameClass.slug}/`}
      className="class-card"
    >
      <div className="class-card-top">
        <span className="class-card-symbol">✦</span>

        <span className="class-category">
          {gameClass.category}
        </span>
      </div>

      <div className="class-card-content">
        <h2>{gameClass.name}</h2>

        <span className="class-subtitle">
          {gameClass.subtitle}
        </span>

        <p>{gameClass.description}</p>
      </div>

      <div className="class-card-meta">
        <span>{gameClass.role}</span>
        <span>Сложность: {gameClass.difficulty}</span>
      </div>

      <div className="class-card-bottom">
        <span>ИЗУЧИТЬ ПУТЬ</span>
        <span className="class-card-arrow">↗</span>
      </div>
    </Link>
  );
}
