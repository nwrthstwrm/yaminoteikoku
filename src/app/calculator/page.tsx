
"use client";

import { useState } from "react";

type Attribute = {
  key: string;
  name: string;
  short: string;
  value: number;
};

type RollEntry = {
  id: number;
  title: string;
  formula: string;
  result: number;
  details: string;
  time: string;
};

const POINT_BUY_LIMIT = 27;
const MIN_ATTRIBUTE = 8;
const MAX_ATTRIBUTE = 15;

// Стоимость достижения каждого значения характеристики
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

const diceOptions = [4, 6, 8, 10, 12, 20, 100];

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

function rollDie(sides: number) {
  return Math.floor(Math.random() * sides) + 1;
}

function rollDice(count: number, sides: number) {
  return Array.from({ length: count }, () => rollDie(sides));
}

function parseDamageFormula(formula: string) {
  const normalized = formula.replace(/\s/g, "").toLowerCase();
  const match = normalized.match(/^(\d*)d(\d+)([+-]\d+)?$/);

  if (!match) {
    throw new Error("Используйте формат 2d6+3 или 1d8");
  }

  const count = Number(match[1] || 1);
  const sides = Number(match[2]);
  const bonus = Number(match[3] || 0);

  if (
    !Number.isInteger(count) ||
    !Number.isInteger(sides) ||
    count < 1 ||
    count > 30 ||
    sides < 2 ||
    sides > 1000
  ) {
    throw new Error("Недопустимые параметры кубиков");
  }

  return { count, sides, bonus };
}

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState("stats");
  const [attributes, setAttributes] = useState<Attribute[]>(initialAttributes);
  const [proficiency, setProficiency] = useState(2);
  const [history, setHistory] = useState<RollEntry[]>([]);

  const [diceCount, setDiceCount] = useState(1);
  const [diceSides, setDiceSides] = useState(20);
  const [diceBonus, setDiceBonus] = useState(0);

  const [checkAttribute, setCheckAttribute] = useState("strength");
  const [checkProficient, setCheckProficient] = useState(false);
  const [checkBonus, setCheckBonus] = useState(0);
  const [difficulty, setDifficulty] = useState(15);

  const [rollMode, setRollMode] = useState("normal");

  const [attackBonus, setAttackBonus] = useState(0);
  const [targetAC, setTargetAC] = useState(15);
  const [damageFormula, setDamageFormula] = useState("1d8+2");
  const [damageResistance, setDamageResistance] = useState("normal");

  const [lastResult, setLastResult] = useState<number | null>(null);
  const [lastDetails, setLastDetails] = useState("");

  // Расход и остаток очков распределения
  const spentPoints = getSpentPoints(attributes);
  const remainingPoints = POINT_BUY_LIMIT - spentPoints;

  // Изменение характеристики с проверкой общего лимита
  const updateAttribute = (key: string, requestedValue: number) => {
    setAttributes((previous) => {
      const currentAttribute = previous.find(
        (attribute) => attribute.key === key
      );

      if (!currentAttribute) return previous;

      const otherAttributesCost = previous
        .filter((attribute) => attribute.key !== key)
        .reduce(
          (total, attribute) =>
            total + getAttributeCost(attribute.value),
          0
        );

      // Максимальная стоимость, которую можно потратить на эту характеристику
      const availableForAttribute = POINT_BUY_LIMIT - otherAttributesCost;

      // Ограничиваем значение допустимым диапазоном
      let nextValue = Math.max(
        MIN_ATTRIBUTE,
        Math.min(MAX_ATTRIBUTE, Math.floor(requestedValue))
      );

      // Если очков не хватает, находим максимальное доступное значение
      while (
        nextValue > MIN_ATTRIBUTE &&
        getAttributeCost(nextValue) > availableForAttribute
      ) {
        nextValue -= 1;
      }

      return previous.map((attribute) =>
        attribute.key === key
          ? { ...attribute, value: nextValue }
          : attribute
      );
    });
  };

  const addHistory = (
    title: string,
    formula: string,
    result: number,
    details: string
  ) => {
    const entry: RollEntry = {
      id: Date.now() + Math.random(),
      title,
      formula,
      result,
      details,
      time: new Date().toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setHistory((previous) => [entry, ...previous].slice(0, 30));
    setLastResult(result);
    setLastDetails(details);
  };

  const rollCustomDice = () => {
    const count = Math.max(1, Math.min(30, diceCount));
    const rolls = rollDice(count, diceSides);
    const total =
      rolls.reduce((sum, value) => sum + value, 0) + diceBonus;

    const formula = `${count}d${diceSides}${
      diceBonus ? formatBonus(diceBonus) : ""
    }`;

    addHistory(
      "Бросок кубиков",
      formula,
      total,
      `Выпало: ${rolls.join(", ")}${
        diceBonus ? `; бонус: ${formatBonus(diceBonus)}` : ""
      }`
    );
  };

  const rollCheck = () => {
    const attribute = attributes.find(
      (item) => item.key === checkAttribute
    );

    if (!attribute) return;

    const mod = modifier(attribute.value);
    const prof = checkProficient ? proficiency : 0;
    const bonus = mod + prof + checkBonus;

    const first = rollDie(20);
    const second = rollMode === "normal" ? null : rollDie(20);

    let natural = first;

    if (rollMode === "advantage" && second !== null) {
      natural = Math.max(first, second);
    }

    if (rollMode === "disadvantage" && second !== null) {
      natural = Math.min(first, second);
    }

    const total = natural + bonus;
    const success = total >= difficulty;

    const details =
      `Кубики: ${second === null ? first : `${first}, ${second}`} | ` +
      `Модификатор: ${formatBonus(mod)} | ` +
      `Мастерство: ${formatBonus(prof)} | ` +
      `Дополнительно: ${formatBonus(checkBonus)} | ` +
      `Сложность: ${difficulty} | ` +
      (success ? "Успех" : "Провал");

    addHistory(
      `Проверка: ${attribute.name}`,
      `d20 ${formatBonus(bonus)}`,
      total,
      details
    );
  };

  const rollAttack = () => {
    const first = rollDie(20);

    const natural =
      rollMode === "advantage"
        ? Math.max(first, rollDie(20))
        : rollMode === "disadvantage"
          ? Math.min(first, rollDie(20))
          : first;

    const total = natural + attackBonus;
    const critical = natural === 20;
    const fumble = natural === 1;
    const hit = !fumble && (critical || total >= targetAC);

    addHistory(
      "Атака",
      `d20 ${formatBonus(attackBonus)}`,
      total,
      `Выпало: ${natural} | КД цели: ${targetAC} | ` +
        (critical
          ? "Критический успех"
          : fumble
            ? "Критическая неудача"
            : hit
              ? "Попадание"
              : "Промах")
    );
  };

  const rollDamage = () => {
    try {
      const parsed = parseDamageFormula(damageFormula);

      const count =
        damageResistance === "vulnerable"
          ? parsed.count * 2
          : parsed.count;

      const rolls = rollDice(count, parsed.sides);
      const raw =
        rolls.reduce((sum, value) => sum + value, 0) + parsed.bonus;

      let finalDamage = Math.max(0, raw);

      if (damageResistance === "resistant") {
        finalDamage = Math.floor(finalDamage / 2);
      }

      if (damageResistance === "immune") {
        finalDamage = 0;
      }

      addHistory(
        "Расчёт урона",
        damageFormula,
        finalDamage,
        `Кости: ${rolls.join(", ")} | Исходный урон: ${raw} | ` +
          `Тип воздействия: ${
            damageResistance === "normal"
              ? "обычный"
              : damageResistance === "resistant"
                ? "сопротивление"
                : damageResistance === "vulnerable"
                  ? "уязвимость"
                  : "иммунитет"
          }`
      );
    } catch (error) {
      setLastResult(null);
      setLastDetails(
        error instanceof Error ? error.message : "Ошибка формулы"
      );
    }
  };

  const clearHistory = () => {
    setHistory([]);
    setLastResult(null);
    setLastDetails("");
  };

  const resetAttributes = () => {
    setAttributes(initialAttributes.map((attribute) => ({ ...attribute })));
  };

  const tabs = [
    { id: "stats", label: "Характеристики" },
    { id: "dice", label: "Кубики" },
    { id: "checks", label: "Проверки" },
    { id: "combat", label: "Сражение" },
  ];

  return (
    <main className="calc-page">
      <div className="calc-container">
        <header className="calc-header">
          <div className="calc-eyebrow">Yami no Teikoku</div>

          <h1 className="calc-title">Игровой калькулятор</h1>

          <p className="calc-description">
            Инструменты для расчёта характеристик, проверок,
            бросков кубиков и боевых действий. Пусть случай
            решает лишь то, что не подвластно вашей воле.
          </p>
        </header>

        <nav className="calc-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`calc-tab ${activeTab === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="calc-layout">
          <section className="calc-main">
            {activeTab === "stats" && (
              <div className="calc-panel">
                <div className="calc-section-header">
                  <h2 className="calc-section-title">
                    Основные характеристики
                  </h2>

                  <p className="calc-section-description">
                    Распределите очки между шестью характеристиками.
                    Каждое повышение расходует часть общего запаса.
                  </p>
                </div>

                <div className="calc-field">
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
                        width: `${(spentPoints / POINT_BUY_LIMIT) * 100}%`,
                      }}
                    />
                  </div>

                  <p className="calc-section-description">
                    Начальное значение — 8. Минимум — 8, максимум — 15.
                    Стоимость повышения зависит от итогового значения.
                  </p>
                </div>

                <div className="calc-field">
                  <label className="calc-label" htmlFor="proficiency">
                    Бонус мастерства
                  </label>
                  <input
                    id="proficiency"
                    type="number"
                    min={0}
                    max={20}
                    value={proficiency}
                    onChange={(e) =>
                      setProficiency(
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className="calc-input"
                  />
                </div>

                <div className="calc-attributes">
                  {attributes.map((attribute) => {
                    const mod = modifier(attribute.value);
                    const currentCost = getAttributeCost(attribute.value);
                    const otherCost = spentPoints - currentCost;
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
                            Стоимость: {currentCost} очк.
                          </span>
                        </div>

                        <div className="calc-attribute-controls">
                          <button
                            onClick={() =>
                              updateAttribute(
                                attribute.key,
                                attribute.value - 1
                              )
                            }
                            disabled={attribute.value <= MIN_ATTRIBUTE}
                            className="calc-icon-button"
                            aria-label={`Уменьшить ${attribute.name}`}
                          >
                            −
                          </button>

                          <input
                            type="number"
                            min={MIN_ATTRIBUTE}
                            max={MAX_ATTRIBUTE}
                            value={attribute.value}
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
                                attribute.value + 1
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

                <button
                  onClick={resetAttributes}
                  className="calc-button secondary full"
                >
                  Сбросить распределение
                </button>

                <div className="calc-table-wrap">
                  <h3 className="calc-section-title">
                    Стоимость характеристик
                  </h3>

                  <table className="calc-table">
                    <thead>
                      <tr>
                        <th>Значение</th>
                        <th>Стоимость</th>
                        <th>Модификатор</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(ATTRIBUTE_COSTS).map(
                        ([value, cost]) => (
                          <tr key={value}>
                            <td>{value}</td>
                            <td>{cost}</td>
                            <td>{formatBonus(modifier(Number(value)))}</td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="calc-table-wrap">
                  <h3 className="calc-section-title">
                    Таблица модификаторов
                  </h3>

                  <table className="calc-table">
                    <thead>
                      <tr>
                        <th>Характеристика</th>
                        <th>Значение</th>
                        <th>Модификатор</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attributes.map((attribute) => (
                        <tr key={attribute.key}>
                          <td>{attribute.name}</td>
                          <td>{attribute.value}</td>
                          <td>
                            {formatBonus(modifier(attribute.value))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "dice" && (
              <div className="calc-panel">
                <h2 className="calc-section-title">Бросок кубиков</h2>
                <p className="calc-section-description">
                  Выберите тип кубика и количество бросков.
                </p>

                <div className="calc-dice-options">
                  {diceOptions.map((sides) => (
                    <button
                      key={sides}
                      onClick={() => setDiceSides(sides)}
                      className={`calc-dice-option ${
                        diceSides === sides ? "active" : ""
                      }`}
                    >
                      <span className="calc-dice-symbol">d{sides}</span>
                      <span className="calc-dice-caption">Кубик</span>
                    </button>
                  ))}
                </div>

                <div className="calc-form">
                  <label className="calc-field">
                    <span className="calc-label">Количество кубиков</span>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={diceCount}
                      onChange={(e) =>
                        setDiceCount(
                          Math.max(
                            1,
                            Math.min(30, Number(e.target.value) || 1)
                          )
                        )
                      }
                      className="calc-input"
                    />
                  </label>

                  <label className="calc-field">
                    <span className="calc-label">Дополнительный бонус</span>
                    <input
                      type="number"
                      value={diceBonus}
                      onChange={(e) =>
                        setDiceBonus(Number(e.target.value) || 0)
                      }
                      className="calc-input"
                    />
                  </label>

                  <button
                    onClick={rollCustomDice}
                    className="calc-button full"
                  >
                    Бросить кубики
                  </button>
                </div>
              </div>
            )}

            {activeTab === "checks" && (
              <div className="calc-panel">
                <h2 className="calc-section-title">
                  Проверка характеристики
                </h2>

                <p className="calc-section-description">
                  Бросок d20 с учётом характеристики, мастерства и
                  дополнительных бонусов.
                </p>

                <div className="calc-form">
                  <label className="calc-field full">
                    <span className="calc-label">Характеристика</span>
                    <select
                      value={checkAttribute}
                      onChange={(e) => setCheckAttribute(e.target.value)}
                      className="calc-select"
                    >
                      {attributes.map((attribute) => (
                        <option key={attribute.key} value={attribute.key}>
                          {attribute.name} (
                          {formatBonus(modifier(attribute.value))})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="calc-checkbox full">
                    <input
                      type="checkbox"
                      checked={checkProficient}
                      onChange={(e) =>
                        setCheckProficient(e.target.checked)
                      }
                    />
                    Владение навыком — добавить бонус мастерства
                  </label>

                  <label className="calc-field">
                    <span className="calc-label">Дополнительный бонус</span>
                    <input
                      type="number"
                      value={checkBonus}
                      onChange={(e) =>
                        setCheckBonus(Number(e.target.value) || 0)
                      }
                      className="calc-input"
                    />
                  </label>

                  <label className="calc-field">
                    <span className="calc-label">Сложность проверки</span>
                    <input
                      type="number"
                      min={1}
                      value={difficulty}
                      onChange={(e) =>
                        setDifficulty(
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      }
                      className="calc-input"
                    />
                  </label>

                  <div className="calc-field full">
                    <span className="calc-label">Условия броска</span>

                    <div className="calc-mode-options">
                      {[
                        { id: "normal", label: "Обычный" },
                        { id: "advantage", label: "Преимущество" },
                        { id: "disadvantage", label: "Помеха" },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setRollMode(mode.id)}
                          className={`calc-mode-button ${
                            rollMode === mode.id ? "active" : ""
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button onClick={rollCheck} className="calc-button full">
                    Совершить проверку
                  </button>
                </div>
              </div>
            )}

            {activeTab === "combat" && (
              <div className="calc-panel">
                <h2 className="calc-section-title">Боевые расчёты</h2>

                <p className="calc-section-description">
                  Определение попадания и расчёт нанесённого урона.
                </p>

                <div className="calc-combat-section">
                  <h3 className="calc-section-title">Проверка атаки</h3>

                  <div className="calc-form">
                    <label className="calc-field">
                      <span className="calc-label">Бонус атаки</span>
                      <input
                        type="number"
                        value={attackBonus}
                        onChange={(e) =>
                          setAttackBonus(Number(e.target.value) || 0)
                        }
                        className="calc-input"
                      />
                    </label>

                    <label className="calc-field">
                      <span className="calc-label">Класс защиты цели</span>
                      <input
                        type="number"
                        min={0}
                        value={targetAC}
                        onChange={(e) =>
                          setTargetAC(
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className="calc-input"
                      />
                    </label>

                    <button
                      onClick={rollAttack}
                      className="calc-button full"
                    >
                      Бросить атаку
                    </button>
                  </div>
                </div>

                <div className="calc-combat-section">
                  <h3 className="calc-section-title">Расчёт урона</h3>

                  <div className="calc-form">
                    <label className="calc-field full">
                      <span className="calc-label">Формула урона</span>
                      <input
                        value={damageFormula}
                        onChange={(e) => setDamageFormula(e.target.value)}
                        placeholder="Например: 2d6+3"
                        className="calc-input"
                      />
                    </label>

                    <label className="calc-field full">
                      <span className="calc-label">Состояние цели</span>
                      <select
                        value={damageResistance}
                        onChange={(e) =>
                          setDamageResistance(e.target.value)
                        }
                        className="calc-select"
                      >
                        <option value="normal">Обычный урон</option>
                        <option value="resistant">
                          Сопротивление — половина урона
                        </option>
                        <option value="vulnerable">
                          Уязвимость — двойной урон
                        </option>
                        <option value="immune">
                          Иммунитет — урон отсутствует
                        </option>
                      </select>
                    </label>

                    <button
                      onClick={rollDamage}
                      className="calc-button secondary full"
                    >
                      Рассчитать урон
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="calc-sidebar">
            <div className="calc-card">
              <div className="calc-card-heading">
                <h2 className="calc-card-title">Последний результат</h2>
                <span className="calc-last-result-label">DICE</span>
              </div>

              <div className="calc-last-result">
                <div className="calc-result-label">
                  Выпавшее значение
                </div>

                <div className="calc-last-result-value">
                  {lastResult === null ? "—" : lastResult}
                </div>
              </div>

              <p className="calc-last-result-details">
                {lastDetails ||
                  "Здесь появится результат вашего следующего броска."}
              </p>
            </div>

            <div className="calc-card">
              <div className="calc-history-heading">
                <h3 className="calc-card-title">История бросков</h3>

                <button
                  onClick={clearHistory}
                  className="calc-clear-button"
                >
                  Очистить
                </button>
              </div>

              {history.length === 0 ? (
                <p className="calc-empty">
                  Пока здесь ничего нет. Совершите первый бросок.
                </p>
              ) : (
                <div className="calc-history">
                  {history.map((entry) => (
                    <div key={entry.id} className="calc-history-item">
                      <div className="calc-history-info">
                        <div className="calc-history-name">
                          {entry.title}
                        </div>

                        <div className="calc-history-formula">
                          {entry.formula} · {entry.time}
                        </div>

                        <div className="calc-history-details">
                          {entry.details}
                        </div>
                      </div>

                      <div className="calc-history-result">
                        {entry.result}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        <footer className="calc-footer">
          Yami no Teikoku · Империя Тьмы
        </footer>
      </div>
    </main>
  );
}
