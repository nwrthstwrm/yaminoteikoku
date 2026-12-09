
"use client";

import { useMemo, useState } from "react";

import type { Race } from "@/data/races";
import RaceCard from "@/components/RaceCard";

type RaceCatalogProps = {
  races: Race[];
};

export default function RaceCatalog({
  races,
}: RaceCatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все");

  const categories = [
    "Все",
    ...Array.from(
      new Set(races.map((race) => race.category))
    ),
  ];

  const filteredRaces = useMemo(() => {
    return races.filter((race) => {
      const matchesCategory =
        category === "Все" ||
        race.category === category;

      const searchableText = [
        race.name,
        race.subtitle,
        race.shortDescription,
        race.description,
        race.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.toLowerCase().trim()
      );

      return matchesCategory && matchesSearch;
    });
  }, [races, search, category]);

  return (
    <div className="race-catalog">
      <div className="race-controls">
        <div className="race-search">
          <span>⌕</span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Найти расу..."
            aria-label="Поиск рас"
          />
        </div>

        <div className="race-filters">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={
                category === item
                  ? "race-filter active"
                  : "race-filter"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="race-results">
        <span>
          НАЙДЕНО ЗАПИСЕЙ: {filteredRaces.length}
        </span>

        <span>АРХИВ НАРОДНОСТЕЙ</span>
      </div>

      <div className="races-grid">
        {filteredRaces.map((race) => (
          <RaceCard
            key={race.slug}
            race={race}
          />
        ))}
      </div>

      {filteredRaces.length === 0 && (
        <div className="race-empty">
          <span>☯</span>
          <p>Такая запись не найдена в архиве.</p>
        </div>
      )}
    </div>
  );
}
