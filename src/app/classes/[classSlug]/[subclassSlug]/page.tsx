import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { classes } from "@/data/classes";
import { slugify } from "@/lib/slugify";

type PageProps = {
  params: Promise<{
    classSlug: string;
    subclassSlug: string;
  }>;
};

function findSubclass(
  classSlug: string,
  subclassSlug: string
) {
  const gameClass = classes.find(
    (item) => item.slug === classSlug
  );

  if (!gameClass) {
    return null;
  }

  const subclass = gameClass.subclasses.find(
    (item) => slugify(item.name) === subclassSlug
  );

  if (!subclass) {
    return null;
  }

  return {
    gameClass,
    subclass,
  };
}

export function generateStaticParams() {
  return classes.flatMap((gameClass) =>
    gameClass.subclasses.map((subclass) => ({
      classSlug: gameClass.slug,
      subclassSlug: slugify(subclass.name),
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { classSlug, subclassSlug } = await params;

  const result = findSubclass(
    classSlug,
    subclassSlug
  );

  if (!result) {
    return {
      title: "Подкласс не найден | Ями Тэйкоку",
    };
  }

  return {
    title: `${result.subclass.name} | Ями Тэйкоку`,
    description: result.subclass.description,
  };
}

export default async function SubclassPage({
  params,
}: PageProps) {
  const { classSlug, subclassSlug } = await params;

  const result = findSubclass(
    classSlug,
    subclassSlug
  );

  if (!result) {
    notFound();
  }

  const { gameClass, subclass } = result;

  return (
    <main className="page-content subclass-detail">
      {/* Навигация */}
      <nav
        className="breadcrumbs"
        aria-label="Навигация по разделам"
      >
        <Link href="/classes/">Классы</Link>

        <span aria-hidden="true">/</span>

        <Link href={`/classes/${gameClass.slug}/`}>
          {gameClass.name}
        </Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          {subclass.name}
        </span>
      </nav>

      {/* Заголовок */}
      <header className="subclass-detail__header">
        <p className="page-eyebrow">
          {gameClass.name} · Подкласс
        </p>

        <h1>{subclass.name}</h1>

        <p className="page-description">
          {subclass.description}
        </p>
      </header>

      {/* Содержимое */}
      <div className="subclass-detail__layout">
        <article className="subclass-detail__main">
          <section className="lore-panel">
            <h2>Путь и происхождение</h2>

            <p>
              {subclass.description}
            </p>
          </section>

          <section className="subclass-detail__section">
            <h2>Стиль игры</h2>

            <p>
              {subclass.description}
            </p>
          </section>

          <section className="subclass-detail__section">
            <h2>Особенности</h2>

            <div className="feature-list">
              <article className="feature-card">
                <div className="feature-card__top">
                  <h3>{subclass.name}</h3>
                  <span>Специализация</span>
                </div>

                <p>{subclass.description}</p>
              </article>
            </div>
          </section>
        </article>

        {/* Информация о классе */}
        <aside className="subclass-detail__aside">
          <div className="info-panel">
            <p className="info-panel__label">
              Основной класс
            </p>

            <h2>{gameClass.name}</h2>

            <Link
              href={`/classes/${gameClass.slug}/`}
              className="text-link"
            >
              Вернуться к классу →
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}