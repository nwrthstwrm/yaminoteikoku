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

export async function generateStaticParams() {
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
    description: result.subclass.shortDescription,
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
    <main className="subclass-detail-page">
      {/* Навигация */}
      <nav
        className="subclass-detail-breadcrumb"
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
      <header className="subclass-detail-header">
        <p className="subclass-detail-eyebrow">
          {gameClass.name} · Подкласс
        </p>

        <h1>{subclass.name}</h1>

        <p className="subclass-detail-description">
          {subclass.description}
        </p>
      </header>

      {/* Содержимое */}
      <div className="subclass-detail-layout">
        <article className="subclass-detail-main">
          {/* Путь и происхождение */}
          <section className="lore-panel">
            <h2>Путь и происхождение</h2>
            <p>{subclass.lore}</p>
          </section>

          {/* Стиль игры */}
          <section>
            <h2>Стиль игры</h2>
            <p>{subclass.playstyle}</p>
          </section>
        </article>

        {/* Информация о классе */}
        <aside className="subclass-detail-aside">
          <div className="subclass-detail-info">
            <p className="subclass-detail-info-label">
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