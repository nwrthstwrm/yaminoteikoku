
"use client";

import { useMemo, useState } from "react";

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

const initialAttributes: Attribute[] = [
  { key: "strength", name: "Сила", short: "СИЛ", value: 10 },
  { key: "dexterity", name: "Ловкость", short: "ЛОВ", value: 10 },
  { key: "constitution", name: "Телосложение", short: "ТЕЛ", value: 10 },
  { key: "intelligence", name: "Интеллект", short: "ИНТ", value: 10 },
  { key: "wisdom", name: "Мудрость", short: "МДР", value: 10 },
  { key: "charisma", name: "Харизма", short: "ХАР", value: 10 },
];

const diceOptions = [4, 6, 8, 10, 12, 20, 100];

const modifier = (value: number) => Math.floor((value - 10) / 2);

const formatBonus = (value: number) =>
  value >= 0 ? `+${value}` : `${value}`;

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

  const [attributes, setAttributes] =
    useState<Attribute[]>(initialAttributes);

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

  const attributeModifiers = useMemo(
    () =>
      Object.fromEntries(
        attributes.map((attribute) => [
          attribute.key,
          modifier(attribute.value),
        ])
      ),
    [attributes]
  );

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

  const updateAttribute = (key: string, value: number) => {
    setAttributes((previous) =>
      previous.map((attribute) =>
        attribute.key === key
          ? {
              ...attribute,
              value: Math.max(1, Math.min(30, value)),
            }
          : attribute
      )
    );
  };

  const rollCustomDice = () => {
    const count = Math.max(1, Math.min(30, diceCount));
    const rolls = rollDice(count, diceSides);
    const total = rolls.reduce((sum, value) => sum + value, 0) + diceBonus;

    const formula = `${count}d${diceSides}${diceBonus ? formatBonus(diceBonus) : ""}`;

    addHistory(
      "Бросок кубиков",
      formula,
      total,
      `Выпало: ${rolls.join(", ")}${diceBonus ? `; бонус: ${formatBonus(diceBonus)}` : ""}`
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
    const natural = rollMode === "advantage"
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
      const count = damageResistance === "vulnerable"
        ? parsed.count * 2
        : parsed.count;

      const rolls = rollDice(count, parsed.sides);
      const raw = rolls.reduce((sum, value) => sum + value, 0) + parsed.bonus;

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
        `Тип воздействия: ${damageResistance === "normal"
          ? "обычный"
          : damageResistance === "resistant"
            ? "сопротивление"
            : damageResistance === "vulnerable"
              ? "уязвимость"
              : "иммунитет"}`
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

  const tabs = [
    { id: "stats", label: "Характеристики" },
    { id: "dice", label: "Кубики" },
    { id: "checks", label: "Проверки" },
    { id: "combat", label: "Сражение" },
  ];

  return (
    <main className="min-h-screen bg-[#11100f] text-[#e8dfd1] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-9 border-b border-[#76604b]/30 pb-7">
          <div className="text-xs uppercase tracking-[0.35em] text-[#a88b67] mb-3">
            Yami no Teikoku
          </div>

          <h1 className="text-3xl md:text-5xl font-serif tracking-wide">
            Игровой калькулятор
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a69a89]">
            Инструменты для расчёта характеристик, проверок,
            бросков кубиков и боевых действий. Пусть случай
            решает лишь то, что не подвластно вашей воле.
          </p>
        </header>

        <nav className="mb-8 flex flex-wrap gap-2 border-b border-[#76604b]/30 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-xs md:text-sm tracking-wide transition border ${
                activeTab === tab.id
                  ? "bg-[#493629] border-[#9d7956] text-[#f0dfc7]"
                  : "bg-[#1a1816] border-[#3b322b] text-[#a69a89] hover:border-[#8c7054]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-7">

          <section className="min-w-0">

            {activeTab === "stats" && (
              <div>
                <div className="flex flex-wrap justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-xl font-serif">Основные характеристики</h2>
                    <p className="text-xs text-[#8e8172] mt-2">
                      Изменяйте значения, чтобы автоматически пересчитать модификаторы.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <label htmlFor="proficiency" className="text-[#b5a48e]">
                      Бонус мастерства
                    </label>
                    <input
                      id="proficiency"
                      type="number"
                      min={0}
                      max={20}
                      value={proficiency}
                      onChange={(e) =>
                        setProficiency(Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-16 bg-[#211d19] border border-[#594637] px-2 py-2 text-center"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {attributes.map((attribute) => {
                    const mod = modifier(attribute.value);

                    return (
                      <div
                        key={attribute.key}
                        className="border border-[#493a2e] bg-[#191715] p-5"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-xs tracking-[0.2em] text-[#a88b67]">
                              {attribute.short}
                            </div>
                            <div className="mt-1 font-serif text-lg">
                              {attribute.name}
                            </div>
                          </div>

                          <div className="text-3xl font-serif text-[#d3b28a]">
                            {formatBonus(mod)}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#8e8172]">
                            Значение
                          </span>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateAttribute(attribute.key, attribute.value - 1)
                              }
                              className="w-8 h-8 border border-[#594637] hover:bg-[#493629]"
                            >
                              −
                            </button>

                            <input
                              type="number"
                              min={1}
                              max={30}
                              value={attribute.value}
                              onChange={(e) =>
                                updateAttribute(
                                  attribute.key,
                                  Number(e.target.value) || 1
                                )
                              }
                              className="w-12 bg-transparent text-center text-lg"
                            />

                            <button
                              onClick={() =>
                                updateAttribute(attribute.key, attribute.value + 1)
                              }
                              className="w-8 h-8 border border-[#594637] hover:bg-[#493629]"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 border border-[#493a2e] bg-[#191715] p-5">
                  <h3 className="font-serif text-lg mb-3">
                    Таблица модификаторов
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {attributes.map((attribute) => (
                      <div key={attribute.key} className="text-sm">
                        <span className="text-[#a69a89]">
                          {attribute.name}
                        </span>
                        <span className="float-right text-[#d3b28a]">
                          {formatBonus(modifier(attribute.value))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "dice" && (
              <div className="border border-[#493a2e] bg-[#191715] p-5 md:p-7">
                <h2 className="font-serif text-2xl mb-2">Бросок кубиков</h2>
                <p className="text-sm text-[#8e8172] mb-7">
                  Выберите тип кубика и количество бросков.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
                  {diceOptions.map((sides) => (
                    <button
                      key={sides}
                      onClick={() => setDiceSides(sides)}
                      className={`p-4 border transition ${
                        diceSides === sides
                          ? "border-[#bd9466] bg-[#493629] text-[#f0dfc7]"
                          : "border-[#493a2e] bg-[#211d19] text-[#b5a48e] hover:border-[#8c7054]"
                      }`}
                    >
                      <div className="text-2xl font-serif">d{sides}</div>
                      <div className="text-[10px] uppercase tracking-widest mt-1">
                        Кубик
                      </div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <label className="text-sm text-[#b5a48e]">
                    Количество кубиков
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={diceCount}
                      onChange={(e) =>
                        setDiceCount(Math.max(1, Math.min(30, Number(e.target.value) || 1)))
                      }
                      className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                    />
                  </label>

                  <label className="text-sm text-[#b5a48e]">
                    Дополнительный бонус
                    <input
                      type="number"
                      value={diceBonus}
                      onChange={(e) => setDiceBonus(Number(e.target.value) || 0)}
                      className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                    />
                  </label>
                </div>

                <button
                  onClick={rollCustomDice}
                  className="w-full bg-[#725039] hover:bg-[#896345] text-[#fff0dc] py-4 tracking-widest uppercase text-sm transition"
                >
                  Бросить кубики
                </button>
              </div>
            )}

            {activeTab === "checks" && (
              <div className="border border-[#493a2e] bg-[#191715] p-5 md:p-7">
                <h2 className="font-serif text-2xl mb-2">
                  Проверка характеристики
                </h2>
                <p className="text-sm text-[#8e8172] mb-7">
                  Бросок d20 с учётом характеристики, мастерства и дополнительных бонусов.
                </p>

                <div className="space-y-5">
                  <label className="block text-sm text-[#b5a48e]">
                    Характеристика
                    <select
                      value={checkAttribute}
                      onChange={(e) => setCheckAttribute(e.target.value)}
                      className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                    >
                      {attributes.map((attribute) => (
                        <option key={attribute.key} value={attribute.key}>
                          {attribute.name} ({formatBonus(modifier(attribute.value))})
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex items-center justify-between gap-3 border border-[#493a2e] p-4">
                    <div>
                      <div className="text-sm">Владение навыком</div>
                      <div className="text-xs text-[#8e8172] mt-1">
                        Добавить бонус мастерства
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={checkProficient}
                      onChange={(e) => setCheckProficient(e.target.checked)}
                      className="h-5 w-5 accent-[#a77b51]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="text-sm text-[#b5a48e]">
                      Дополнительный бонус
                      <input
                        type="number"
                        value={checkBonus}
                        onChange={(e) => setCheckBonus(Number(e.target.value) || 0)}
                        className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                      />
                    </label>

                    <label className="text-sm text-[#b5a48e]">
                      Сложность проверки
                      <input
                        type="number"
                        min={1}
                        value={difficulty}
                        onChange={(e) => setDifficulty(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                      />
                    </label>
                  </div>

                  <div>
                    <div className="text-sm text-[#b5a48e] mb-2">
                      Условия броска
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "normal", label: "Обычный" },
                        { id: "advantage", label: "Преимущество" },
                        { id: "disadvantage", label: "Помеха" },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setRollMode(mode.id)}
                          className={`px-2 py-3 text-xs border ${
                            rollMode === mode.id
                              ? "border-[#bd9466] bg-[#493629]"
                              : "border-[#493a2e] bg-[#211d19]"
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={rollCheck}
                    className="w-full bg-[#725039] hover:bg-[#896345] py-4 text-sm uppercase tracking-widest"
                  >
                    Совершить проверку
                  </button>
                </div>
              </div>
            )}

            {activeTab === "combat" && (
              <div className="border border-[#493a2e] bg-[#191715] p-5 md:p-7">
                <h2 className="font-serif text-2xl mb-2">
                  Боевые расчёты
                </h2>
                <p className="text-sm text-[#8e8172] mb-7">
                  Определение попадания и расчёт нанесённого урона.
                </p>

                <div className="space-y-5">
                  <div className="border-b border-[#493a2e] pb-5">
                    <h3 className="font-serif text-lg mb-4">Проверка атаки</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="text-sm text-[#b5a48e]">
                        Бонус атаки
                        <input
                          type="number"
                          value={attackBonus}
                          onChange={(e) => setAttackBonus(Number(e.target.value) || 0)}
                          className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                        />
                      </label>

                      <label className="text-sm text-[#b5a48e]">
                        Класс защиты цели
                        <input
                          type="number"
                          min={0}
                          value={targetAC}
                          onChange={(e) => setTargetAC(Math.max(0, Number(e.target.value) || 0))}
                          className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                        />
                      </label>
                    </div>

                    <button
                      onClick={rollAttack}
                      className="w-full mt-4 bg-[#725039] hover:bg-[#896345] py-3 text-sm uppercase tracking-widest"
                    >
                      Бросить атаку
                    </button>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg mb-4">Расчёт урона</h3>

                    <label className="block text-sm text-[#b5a48e]">
                      Формула урона
                      <input
                        value={damageFormula}
                        onChange={(e) => setDamageFormula(e.target.value)}
                        placeholder="Например: 2d6+3"
                        className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                      />
                    </label>

                    <label className="block mt-4 text-sm text-[#b5a48e]">
                      Состояние цели
                      <select
                        value={damageResistance}
                        onChange={(e) => setDamageResistance(e.target.value)}
                        className="mt-2 w-full bg-[#211d19] border border-[#594637] p-3"
                      >
                        <option value="normal">Обычный урон</option>
                        <option value="resistant">Сопротивление — половина урона</option>
                        <option value="vulnerable">Уязвимость — двойной урон</option>
                        <option value="immune">Иммунитет — урон отсутствует</option>
                      </select>
                    </label>

                    <button
                      onClick={rollDamage}
                      className="w-full mt-4 border border-[#9d7956] hover:bg-[#493629] py-3 text-sm uppercase tracking-widest"
                    >
                      Рассчитать урон
                    </button>
                  </div>
                </div>
              </div>
            )}

          </section>

          <aside className="border border-[#493a2e] bg-[#191715] p-5 h-fit">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-serif text-xl">Последний результат</h2>
              <span className="text-xs text-[#8e8172]">DICE</span>
            </div>

            <div className="min-h-28 border border-[#594637] bg-[#211d19] flex flex-col justify-center items-center p-4">
              <div className="text-xs uppercase tracking-widest text-[#a88b67]">
                Выпавшее значение
              </div>
              <div className="text-5xl font-serif text-[#d3b28a] mt-2">
                {lastResult === null ? "—" : lastResult}
              </div>
            </div>

            <p className="text-xs leading-6 text-[#a69a89] mt-4 break-words">
              {lastDetails || "Здесь появится результат вашего следующего броска."}
            </p>

            <div className="border-t border-[#493a2e] mt-6 pt-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-lg">История бросков</h3>
                <button
                  onClick={clearHistory}
                  className="text-xs text-[#a88b67] hover:text-[#e8dfd1]"
                >
                  Очистить
                </button>
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-[#766b5e] leading-6">
                  Пока здесь ничего нет. Совершите первый бросок.
                </p>
              ) : (
                <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      className="border-b border-[#493a2e] pb-3"
                    >
                      <div className="flex justify-between gap-3">
                        <span className="text-sm">{entry.title}</span>
                        <span className="text-lg font-serif text-[#d3b28a]">
                          {entry.result}
                        </span>
                      </div>
                      <div className="text-xs text-[#a88b67] mt-1">
                        {entry.formula} · {entry.time}
                      </div>
                      <div className="text-xs text-[#766b5e] mt-1 break-words">
                        {entry.details}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>

        </div>

        <footer className="mt-12 pt-5 border-t border-[#493a2e] text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#766b5e]">
            Yami no Teikoku · Империя Тьмы
          </p>
        </footer>
      </div>
    </main>
  );
}
