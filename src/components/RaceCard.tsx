import Link from "next/link";
import type { Race } from "@/data/races";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type RaceCardProps = {
  race: Race;
};

export default function RaceCard({ race }: RaceCardProps) {
  return (
    <Link
      href={`/races/${race.slug}`}
      className="race-card"
    >
      {race.image && (
        <span
          className="race-card__bg"
          style={{
            backgroundImage: `url(${BASE_PATH}${race.image})`,
          }}
          aria-hidden="true"
        />
      )}

      <div className="race-card__top">
        <span className="race-card__seal">✦</span>

        <span className="race-card__category">
          {race.category}
        </span>
      </div>

      <div className="race-card__content">
        <h2>{race.name}</h2>

        <span className="race-card__subtitle">
          {race.subtitle}
        </span>

        <p>{race.shortDescription}</p>
      </div>

      <div className="race-card__bottom">
        <span>ИЗУЧИТЬ ПРОИСХОЖДЕНИЕ</span>
        <span className="race-card__arrow">↗</span>
      </div>
    </Link>
  );
}