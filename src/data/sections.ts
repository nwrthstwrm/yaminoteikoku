
export type Section = {
  id: string;
  title: string;
  description: string;
  icon: string;
  count: string;
  href: string;
};

export const sections: Section[] = [
  {
    id: "beginner",
    title: "Начало пути",
    description: "Основы игры, броски кубов и создание персонажа.",
    icon: "✦",
    count: "Для новичков",
    href: "#beginner",
  },
    {
    id: "races",
    title: "Расы",
    description: "Народности и их особенности.",
    icon: "◈",
    count: "Народности",
    href: "/races/",
    },
  {
    id: "classes",
    title: "Классы",
    description: "Боевые роли, способности и специализации.",
    icon: "⚔",
    count: "Путь героя",
    href: "/classes/",
  },
  {
    id: "subclasses",
    title: "Подклассы",
    description: "Уникальные направления развития персонажа.",
    icon: "❖",
    count: "Специализации",
    href: "#subclasses",
  },
  {
    id: "abilities",
    title: "Способности",
    description: "Техники, умения и особые действия.",
    icon: "☯",
    count: "Техники",
    href: "#abilities",
  },
  {
    id: "equipment",
    title: "Снаряжение",
    description: "Оружие, броня и предметы странствий.",
    icon: "⚒",
    count: "Предметы",
    href: "#equipment",
  },
  {
    id: "rules",
    title: "Правила",
    description: "Проверки, характеристики и сражения.",
    icon: "骰",
    count: "Игровая система",
    href: "#rules",
  },
  {
    id: "lore",
    title: "Хроники Империи",
    description: "История мира, культы и тайны проклятий.",
    icon: "巻",
    count: "Лор",
    href: "#lore",
  },
  {
    id: "calculator",
    title: "Игровой калькулятор",
    description: "Подсчёт характеристик, броски кубов, проверки и боевые расчёты.",
    icon: "✦",
    count: "Игровые инструменты",
    href: "/calculator/",
  },
];
