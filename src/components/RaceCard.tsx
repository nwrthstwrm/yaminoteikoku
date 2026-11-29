
import Link from "next/link";
import type { Race } from "@/data/races";

type RaceCardProps = {
  race: Race;
};

export default function RaceCard({ race }: RaceCardProps) {
  return (
    <Link
      href={`/races/${race.slug}`}
      className="race-card"
    >
      <div className="race-card-top">
        <span className="race-card-seal">✦</span>

        <span className="race-category">
          {race.category}
        </span>
      </div>

      <div className="race-card-content">
        <h2>{race.name}</h2>

        <span className="race-subtitle">
          {race.subtitle}
        </span>

        <p>{race.description}</p>
      </div>

      <div className="race-card-bottom">
        <span>ИЗУЧИТЬ ПРОИСХОЖДЕНИЕ</span>
        <span className="race-card-arrow">↗</span>
      </div>
    </Link>
  );
}
