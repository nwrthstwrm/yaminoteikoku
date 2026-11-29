
import Link from "next/link";

import ClassCatalog from "@/components/ClassCatalog";
import { classes } from "@/data/classes";

export default function ClassesPage() {
  return (
    <main className="classes-page">
      <div className="classes-breadcrumb">
        <Link href="/">Главная</Link>
        <span>/</span>
        <span>Классы</span>
      </div>

      <section className="classes-hero">
        <div className="classes-hero-symbol">⚔</div>

        <span className="classes-eyebrow">
          ПУТИ ИСКАТЕЛЕЙ
        </span>

        <h1>
          Классы
          <span> персонажей</span>
        </h1>

        <p>
          Каждый герой выбирает собственный путь.
          Одни полагаются на сталь, другие — на
          тайные знания, а третьи находят силу
          в вере, хитрости или ярости.
        </p>

        <div className="classes-hero-divider">
          ✦
        </div>
      </section>

      <section className="classes-content">
        <div className="classes-heading">
          <div>
            <span className="section-eyebrow">
              КАТАЛОГ
            </span>

            <h2>Пути и специализации</h2>
          </div>

          <span className="classes-total">
            {String(classes.length).padStart(2, "0")} ЗАПИСЕЙ
          </span>
        </div>

        <ClassCatalog classes={classes} />
      </section>
    </main>
  );
}
