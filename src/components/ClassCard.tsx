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
      <div className="class-card__top">
        <span className="class-card__symbol">✦</span>

        <span className="class-card__category">
          {gameClass.category}
        </span>
      </div>

      <div className="class-card__content">
        <h2>{gameClass.name}</h2>

        <span className="class-card__subtitle">
          {gameClass.subtitle}
        </span>

        <p>{gameClass.shortDescription}</p>
      </div>

      <div className="class-card__meta">
        <span>{gameClass.role}</span>
        <span>Сложность: {gameClass.difficulty}</span>
      </div>

      <div className="class-card__bottom">
        <span>ИЗУЧИТЬ ПУТЬ</span>
        <span className="class-card__arrow">↗</span>
      </div>
    </Link>
  );
}