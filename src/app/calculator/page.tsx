"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { races } from "@/data/races";

type AttributeKey =
  | "strength"
  | "dexterity"
  | "constitution"
  | "intelligence"
  | "wisdom"
  | "charisma";

type Attribute = {
  key: AttributeKey;
  name: string;
  short: string;
  value: number; // база (8–15), без бонуса расы
};

const POINT_BUY_LIMIT = 27;
const MIN_ATTRIBUTE = 8;
const MAX_ATTRIBUTE = 15;

const ATTRIBUTE_COSTS: Record<number, number> = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
};

const initialAttributes: Attribute[] = [
  { key: "strength", name: "Сила", short: "СИЛ", value: 8 },
  { key: "dexterity", name: "Ловкость", short: "ЛОВ", value: 8 },
  { key: "constitution", name: "Телосложение", short: "ТЕЛ", value: 8 },
  { key: "intelligence", name: "Интеллект", short: "ИНТ", value: 8 },
  { key: "wisdom", name: "Мудрость", short: "МДР", value: 8 },
  { key: "charisma", name: "Харизма", short: "ХАР", value: 8 },
];

const modifier = (value: number) => Math.floor((value - 10) / 2);

const formatBonus = (value: number) =>
  value >= 0 ? `+${value}` : `${value}`;

function getAttributeCost(value: number) {
  return ATTRIBUTE_COSTS[value] ?? 0;
}

function getSpentPoints(attributes: Attribute[]) {
  return attributes.reduce(
    (total, attribute) => total + getAttributeCost(attribute.value),
    0
  );
}

export default function CalculatorPage() {
  const [attributes, setAttributes] = useState<Attribute[]>(
    initialAttributes
  );
  const [raceSlug, setRaceSlug] = useState<string>("");

  const selectedRace = useMemo(
    () => races.find((race) => race.slug === raceSlug) ?? null,
    [raceSlug]
  );

  const raceBonuses = selectedRace?.abilityBonusesMap ?? {};

  const spentPoints = getSpentPoints(attributes);
  const remainingPoints = POINT_BUY_LIMIT - spentPoints;

  /**
   * Обновление базового значения характеристики.
   * requestedValue — это то, что пользователь ввёл в поле,
   * то есть уже с бонусом расы. Поэтому вычитаем бонус.
   */
  const updateAttribute = (key: AttributeKey, requestedValue: number) => {
    setAttributes((previous) => {
      const currentAttribute = previous.find(
        (attribute) => attribute.key === key
      );

      if (!currentAttribute) return previous;

      const raceBonus = raceBonuses[key] ?? 0;

      // Переводим запрошенное итоговое значение в базовое
      const requestedBase = Math.floor(requestedValue - raceBonus);

      const otherAttributesCost = previous
        .filter((attribute) => attribute.key !== key)
        .reduce(
          (total, attribute) =>
            total + getAttributeCost(attribute.value),
          0
        );

      const availableForAttribute = POINT_BUY_LIMIT - otherAttributesCost;

      let nextBase = Math.max(
        MIN_ATTRIBUTE,
        Math.min(MAX_ATTRIBUTE, requestedBase)
      );

      while (
        nextBase > MIN_ATTRIBUTE &&
        getAttributeCost(nextBase) > availableForAttribute
      ) {
        nextBase -= 1;
      }

      return previous.map((attribute) =>
        attribute.key === key
          ? { ...attribute, value: nextBase }
          : attribute
      );
    });
  };

  const resetAttributes = () => {
    setAttributes(
      initialAttributes.map((attribute) => ({ ...attribute }))
    );
    setRaceSlug("");
  };

  return (
    <main className="calc-page">
      <div className="classes-breadcrumb">
        <Link href="/">Главная</Link>
        <span>/</span>
        <span>Калькулятор</span>
      </div>

      <section className="classes-content">
        <div className="classes-heading">
          <div>
            <span className="section-eyebrow">РАСЧЁТ</span>
            <h2>Основные характеристики</h2>
          </div>
        </div>

        <div className="calc-panel">
          <div className="calc-section-header">
            <h2 className="calc-section-title">
              Распределение очков
            </h2>

            <p className="calc-section-description">
              Начальное значение — 8 плюс бонус расы. Минимум базы — 8,
              максимум — 15. Бонус расы прибавляется к стартовому
              значению и не влияет на стоимость очков.
            </p>
          </div>

          {/* Очки распределения */}
          <div className="calc-summary-row">
            <div className="calc-summary-card">
              <span className="calc-label">
                Очки распределения
              </span>

              <div className="calc-points-summary">
                <strong>
                  Осталось: {remainingPoints} / {POINT_BUY_LIMIT}
                </strong>
                <span>
                  Потрачено: {spentPoints} / {POINT_BUY_LIMIT}
                </span>
              </div>

              <div
                className="calc-points-progress"
                role="progressbar"
                aria-valuenow={spentPoints}
                aria-valuemin={0}
                aria-valuemax={POINT_BUY_LIMIT}
                aria-label="Потраченные очки характеристик"
              >
                <div
                  className="calc-points-progress-fill"
                  style={{
                    width: `${
                      (spentPoints / POINT_BUY_LIMIT) * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Раса */}
          <div className="calc-field">
            <label className="calc-label" htmlFor="race">
              Раса
            </label>

            <select
              id="race"
              value={raceSlug}
              onChange={(e) => setRaceSlug(e.target.value)}
              className="calc-input"
            >
              <option value="">Без расы</option>

              {races.map((race) => (
                <option key={race.slug} value={race.slug}>
                  {race.name}
                  {race.abilityBonuses
                    ? ` — ${race.abilityBonuses}`
                    : ""}
                </option>
              ))}
            </select>

            {selectedRace && (
              <p className="calc-section-description">
                Бонусы расы: {selectedRace.abilityBonuses || "нет"}
              </p>
            )}
          </div>

          {/* Карточки характеристик */}
          <div className="calc-attributes">
            {attributes.map((attribute) => {
              const raceBonus = raceBonuses[attribute.key] ?? 0;
              const finalValue = attribute.value + raceBonus;
              const mod = modifier(finalValue);
              const currentCost = getAttributeCost(attribute.value);
              const otherCost = spentPoints - currentCost;

              const canDecrease = attribute.value > MIN_ATTRIBUTE;
              const canIncrease =
                attribute.value < MAX_ATTRIBUTE &&
                otherCost +
                  getAttributeCost(attribute.value + 1) <=
                  POINT_BUY_LIMIT;

              return (
                <div key={attribute.key} className="calc-attribute">
                  <div className="calc-attribute-info">
                    <span className="calc-attribute-short">
                      {attribute.short}
                    </span>

                    <span className="calc-attribute-name">
                      {attribute.name}
                    </span>

                    <div className="calc-modifier">
                      Модификатор
                      <strong>{formatBonus(mod)}</strong>
                    </div>

                    <span className="calc-attribute-cost">
                      Итог: {finalValue}
                      {raceBonus !== 0 && (
                        <>
                          {" "}
                          (база {attribute.value}{" "}
                          {formatBonus(raceBonus)} раса)
                        </>
                      )}
                    </span>

                    <span className="calc-attribute-cost">
                      Стоимость: {currentCost} очк.
                    </span>
                  </div>

                  <div className="calc-attribute-controls">
                    <button
                      onClick={() =>
                        updateAttribute(
                          attribute.key,
                          finalValue - 1
                        )
                      }
                      disabled={!canDecrease}
                      className="calc-icon-button"
                      aria-label={`Уменьшить ${attribute.name}`}
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min={MIN_ATTRIBUTE + raceBonus}
                      max={MAX_ATTRIBUTE + raceBonus}
                      value={finalValue}
                      onChange={(e) => {
                        const value = Number(e.target.value);

                        if (e.target.value !== "") {
                          updateAttribute(attribute.key, value);
                        }
                      }}
                      className="calc-input"
                      aria-label={attribute.name}
                    />

                    <button
                      onClick={() =>
                        updateAttribute(
                          attribute.key,
                          finalValue + 1
                        )
                      }
                      disabled={!canIncrease}
                      className="calc-icon-button"
                      aria-label={`Увеличить ${attribute.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="calc-actions">
            <button
              onClick={resetAttributes}
              className="calc-button secondary"
            >
              Сбросить распределение
            </button>
          </div>

          {/* Таблица итогов */}
          <div className="calc-table-wrap">
            <h3 className="calc-section-title">Итоговые значения</h3>

            <table className="calc-table">
              <thead>
                <tr>
                  <th>Характеристика</th>
                  <th>Раса</th>
                  <th>Итог</th>
                  <th>Модификатор</th>
                </tr>
              </thead>
              <tbody>
                {attributes.map((attribute) => {
                  const raceBonus = raceBonuses[attribute.key] ?? 0;
                  const finalValue = attribute.value + raceBonus;

                  return (
                    <tr key={attribute.key}>
                      <td>{attribute.name}</td>
                      <td>{formatBonus(raceBonus)}</td>
                      <td>{finalValue}</td>
                      <td>{formatBonus(modifier(finalValue))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}