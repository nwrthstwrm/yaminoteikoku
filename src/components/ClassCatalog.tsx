
"use client";

import { useMemo, useState } from "react";

import type { GameClass } from "@/data/classes";
import ClassCard from "@/components/ClassCard";

type ClassCatalogProps = {
  classes: GameClass[];
};

export default function ClassCatalog({
  classes,
}: ClassCatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все");

  const categories = [
    "Все",
    ...Array.from(
      new Set(classes.map((item) => item.category))
    ),
  ];

  const filteredClasses = useMemo(() => {
    return classes.filter((item) => {
      const matchesCategory =
        category === "Все" ||
        item.category === category;

      const text = [
        item.name,
        item.subtitle,
        item.description,
        item.role,
        item.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = text.includes(
        search.toLowerCase().trim()
      );

      return matchesCategory && matchesSearch;
    });
  }, [classes, category, search]);

  return (
    <div className="class-catalog">
      <div className="class-controls">
        <div className="class-search">
          <span>⌕</span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Найти класс..."
            aria-label="Поиск классов"
          />
        </div>

        <div className="class-filters">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={
                category === item
                  ? "class-filter active"
                  : "class-filter"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="class-results">
        <span>
          НАЙДЕНО КЛАССОВ: {filteredClasses.length}
        </span>

        <span>ПУТИ ИСКАТЕЛЕЙ</span>
      </div>

      <div className="classes-grid">
        {filteredClasses.map((item) => (
          <ClassCard
            key={item.slug}
            gameClass={item}
          />
        ))}
      </div>

      {filteredClasses.length === 0 && (
        <div className="class-empty">
          <span>✦</span>
          <p>Такой путь не найден в архиве.</p>
        </div>
      )}
    </div>
  );
}
