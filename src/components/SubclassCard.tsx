import Link from "next/link";
import type { Subclass } from "@/data/subclasses";

type SubclassCardProps = {
  subclass: Subclass;
};

export default function SubclassCard({
  subclass,
}: SubclassCardProps) {
  return (
    <Link
      href={`/classes/${subclass.classSlug}/${subclass.slug}/`}
      className="subclass-card"
    >
      <div className="subclass-card__top">
        <span className="subclass-card__class">
          {subclass.className}
        </span>

        <span className="subclass-card__arrow">↗</span>
      </div>

      <h2>{subclass.name}</h2>

      <p className="subclass-card__subtitle">
        {subclass.subtitle}
      </p>

      <p className="subclass-card__description">
        {subclass.description}
      </p>

      <span className="subclass-card__link">
        Изучить путь
      </span>
    </Link>
  );
}