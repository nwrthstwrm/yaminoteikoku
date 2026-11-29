
import Link from "next/link";
import { notFound } from "next/navigation";

import { races } from "@/data/races";

type RacePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return races.map((race) => ({
    slug: race.slug,
  }));
}

export default async function RacePage({
  params,
}: RacePageProps) {
  const { slug } = await params;

  const race = races.find(
    (item) => item.slug === slug
  );

  if (!race) {
    notFound();
  }

  return (
    <main className="race-detail-page">
      <div className="race-detail-breadcrumb">
        <Link href="/">Главная</Link>
        <span>/</span>
        <Link href="/races/">Расы</Link>
        <span>/</span>
        <span>{race.name}</span>
      </div>

      <section className="race-detail-hero">
        <div className="race-detail-seal">✦</div>

        <span className="races-eyebrow">
          {race.category.toUpperCase()}
        </span>

        <h1>{race.name}</h1>

        <p className="race-detail-subtitle">
          {race.subtitle}
        </p>

        <p className="race-detail-description">
          {race.description}
        </p>
      </section>

      <div className="race-detail-layout">
        <div className="race-detail-main">
          <section className="race-lore">
            <span className="section-eyebrow">
              ПРОИСХОЖДЕНИЕ
            </span>

            <h2>История народа</h2>

            <p>{race.lore}</p>
          </section>

          <section className="race-traits">
            <span className="section-eyebrow">
              ОСОБЕННОСТИ
            </span>

            <h2>Наследие предков</h2>

            <div className="race-traits-list">
              {race.traits.map((trait, index) => (
                <article
                  className="race-trait"
                  key={trait.name}
                >
                  <div className="trait-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <h3>{trait.name}</h3>
                    <p>{trait.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="race-stats">
          <div className="race-stats-header">
            <span>СВЕДЕНИЯ</span>
            <span>✦</span>
          </div>

          <div className="race-stat">
            <span>Размер</span>
            <strong>{race.size}</strong>
          </div>

          <div className="race-stat">
            <span>Скорость</span>
            <strong>{race.speed}</strong>
          </div>

          <div className="race-stat">
            <span>Характеристики</span>
            <strong>{race.abilityBonuses}</strong>
          </div>

          <div className="race-stat">
            <span>Языки</span>
            <strong>{race.languages.join(", ")}</strong>
          </div>

          <div className="race-stats-note">
            Эти сведения могут быть изменены
            правилами вашей кампании.
          </div>
        </aside>
      </div>

      <div className="race-detail-footer">
        <Link href="/races/">
          ← Вернуться к расам
        </Link>
      </div>
    </main>
  );
}
