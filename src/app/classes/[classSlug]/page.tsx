import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { classes } from "@/data/classes";
import { slugify } from "@/lib/slugify";

type PageProps = {
  params: Promise<{
    classSlug: string;
  }>;
};

export async function generateStaticParams() {
  return classes.map((item) => ({
    classSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { classSlug } = await params;

  const gameClass = classes.find(
    (item) => item.slug === classSlug
  );

  if (!gameClass) {
    return {
      title: "Класс не найден | Ями Тэйкоку",
    };
  }

  return {
    title: `${gameClass.name} | Ями Тэйкоку`,
    description: gameClass.shortDescription,
  };
}

export default async function ClassPage({
  params,
}: PageProps) {
  const { classSlug } = await params;

  const gameClass = classes.find(
    (item) => item.slug === classSlug
  );

  if (!gameClass) {
    notFound();
  }

  return (
    <main className="class-detail-page">
      {/* Навигация */}
      <div className="class-detail-breadcrumb">
        <Link href="/">Главная</Link>
        <span>/</span>
        <Link href="/classes/">Классы</Link>
        <span>/</span>
        <span>{gameClass.name}</span>
      </div>

      {/* Заголовок класса */}
      <section className="class-detail-hero">
        <div className="class-detail-symbol">⚔</div>

        <span className="classes-eyebrow">
          {gameClass.category.toUpperCase()}
        </span>

        <h1>{gameClass.name}</h1>

        <p className="class-detail-subtitle">
          {gameClass.subtitle}
        </p>

        <p className="class-detail-description">
          {gameClass.description}
        </p>

        <div className="class-detail-tags">
          <span>{gameClass.category}</span>
          <span>
            Сложность: {gameClass.difficulty}
          </span>
        </div>
      </section>

      {/* Основное содержимое */}
      <div className="class-detail-layout">
        <div className="class-detail-main">
          {/* История класса */}
          <section className="class-lore">
            <span className="section-eyebrow">
              ПРЕДНАЗНАЧЕНИЕ
            </span>

            <h2>Путь класса</h2>

            <p>{gameClass.lore}</p>
          </section>

          {/* Основные способности */}
          <section className="class-features">
            <span className="section-eyebrow">
              ОСОБЕННОСТИ
            </span>

            <h2>Основные умения</h2>

            <div className="class-features-list">
              {gameClass.features.map(
                (feature, index) => (
                  <article
                    className="class-feature"
                    key={feature.name}
                  >
                    <span className="class-feature-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>{feature.name}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </article>
                )
              )}
            </div>
          </section>

          {/* Подклассы */}
          <section className="class-subclasses">
            <span className="section-eyebrow">
              СПЕЦИАЛИЗАЦИИ
            </span>

            <h2>Подклассы</h2>

            <p className="subclasses-intro">
              Подкласс определяет, каким образом
              персонаж развивает свои способности
              и отличается от других представителей
              своего класса.
            </p>

            <div className="subclasses-list">
              {gameClass.subclasses.map(
                (subclass, index) => {
                  const subclassSlug = slugify(
                    subclass.name
                  );

                  return (
                    <Link
                      href={`/classes/${gameClass.slug}/${subclassSlug}/`}
                      className="subclass-card"
                      key={subclass.name}
                    >
                      <span className="subclass-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="subclass-card__content">
                        <h3>{subclass.name}</h3>
                        <p>{subclass.shortDescription}</p>
                      </div>

                      <span
                        className="subclass-arrow"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </Link>
                  );
                }
              )}
            </div>
          </section>
        </div>

        {/* Характеристики класса */}
        <aside className="class-stats">
          <div className="class-stats-header">
            <span>СВЕДЕНИЯ О КЛАССЕ</span>
            <span>✦</span>
          </div>

          <div className="class-stat">
            <span>Основные характеристики</span>
            <strong>
              {gameClass.mainStats.join(", ")}
            </strong>
          </div>

          <div className="class-stat">
            <span>Кость здоровья</span>
            <strong>{gameClass.hitDie}</strong>
          </div>

          <div className="class-stat">
            <span>Доспехи</span>
            <strong>{gameClass.armor}</strong>
          </div>

          <div className="class-stat">
            <span>Оружие</span>
            <strong>{gameClass.weapons}</strong>
          </div>

          <div className="class-stat">
            <span>Роль в группе</span>
            <strong>{gameClass.role}</strong>
          </div>

          <div className="class-stats-note">
            Эти сведения основаны на классической
            системе D&D и могут отличаться
            от правил вашей кампании.
          </div>
        </aside>
      </div>

      {/* Возврат к каталогу */}
      <div className="class-detail-footer">
        <Link href="/classes/">
          ← Вернуться к классам
        </Link>
      </div>
    </main>
  );
}