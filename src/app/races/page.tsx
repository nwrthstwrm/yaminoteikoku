
import Link from "next/link";

import RaceCatalog from "@/components/RaceCatalog";
import { races } from "@/data/races";

export default function RacesPage() {
  return (
    <main className="races-page">
      <div className="races-breadcrumb">
        <Link href="/">Главная</Link>
        <span>/</span>
        <span>Расы</span>
      </div>

      <section className="races-hero">
        <div className="races-hero-symbol">◈</div>

        <span className="races-eyebrow">
          АРХИВ НАРОДНОСТЕЙ
        </span>

        <h1>
          Расы
          <span> Империи</span>
        </h1>

        <p>
          Народы, рождённые из разных судеб.
          Каждый несёт в себе наследие предков,
          собственные традиции и тайны.
        </p>

        <div className="races-hero-divider">
          ✦
        </div>
      </section>

      <section className="races-content">
        <div className="races-heading">
          <div>
            <span className="section-eyebrow">
              КАТАЛОГ
            </span>

            <h2>Народности и происхождение</h2>
          </div>

          <span className="races-total">
            {String(races.length).padStart(2, "0")} ЗАПИСЕЙ
          </span>
        </div>

        <RaceCatalog races={races} />
      </section>
    </main>
  );
}
