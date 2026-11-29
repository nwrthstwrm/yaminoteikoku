
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="yami-home">
      {/* Навигация */}
      <nav className="yami-nav">
        <Link href="/" className="yami-nav__brand">
          <div className="yami-nav__seal">
            <span>夜</span>
          </div>

          <div className="yami-nav__brand-text">
            <strong>YAMI NO TEIKOKU</strong>
            <small>ХРОНИКИ ТЁМНОЙ ИМПЕРИИ</small>
          </div>
        </Link>

        <div className="yami-nav__links">
          <Link href="/classes/">Классы</Link>
          <Link href="/races/">Расы</Link>
          <Link href="/rules/">Правила</Link>
          <Link href="/world/">Мир</Link>
        </div>
      </nav>

      {/* Главный экран */}
      <section className="yami-hero">
        <div className="yami-hero__content">
          <div className="yami-hero__eyebrow">
            Хроники проклятой империи
          </div>

          <h1 className="yami-hero__title">
            YAMI NO
            <br />
            TEIKOKU

            <span>闇の帝国</span>
          </h1>

          <p className="yami-hero__description">
            В эпоху, когда древние боги пробуждаются
            под руинами храмов, а проклятия обретают
            плоть, судьба империи зависит от тех,
            кто осмелится взглянуть во тьму.
          </p>

          <div className="yami-hero__actions">
            <Link
              href="/classes/"
              className="yami-button"
            >
              Открыть хроники

              <span className="yami-button__arrow">
                →
              </span>
            </Link>

            <Link
              href="/world/"
              className="yami-hero__secondary"
            >
              Узнать о мире
            </Link>
          </div>
        </div>

        {/* Большой декоративный иероглиф */}
        <div
          className="yami-hero__kanji"
          aria-hidden="true"
        >
          呪
        </div>

        <div className="yami-hero__vertical-text">
          проклятие · тьма · вечность
        </div>

        <div className="yami-hero__bottom">
          <span>Эпоха проклятий</span>
          <span>Империя погружается во тьму</span>
        </div>
      </section>

      {/* Разделы сайта */}
      <section
        className="yami-chronicles"
        id="chronicles"
      >
        <div className="yami-section-heading">
          <span className="yami-section-heading__eyebrow">
            ЗАПИСИ ИМПЕРСКОГО АРХИВА
          </span>

          <h2>Хроники</h2>

          <p>
            Изучите пути тех, кто сражается с
            проклятиями, узнайте о древних существах
            и раскройте тайны мира, стоящего на
            границе гибели.
          </p>
        </div>

        <div className="yami-chapter-grid">
          <Link
            href="/classes/"
            className="yami-chapter"
          >
            <span className="yami-chapter__number">
              第一章 · 01
            </span>

            <div className="yami-chapter__content">
              <h3>Пути воинов</h3>

              <p>
                Классы, боевые искусства и
                специализации тех, кто бросает
                вызов проклятиям.
              </p>

              <div className="yami-chapter__footer">
                <span>Изучить классы</span>
                <span>↗</span>
              </div>
            </div>
          </Link>

          <Link
            href="/races/"
            className="yami-chapter"
          >
            <span className="yami-chapter__number">
              第二章 · 02
            </span>

            <div className="yami-chapter__content">
              <h3>Народы империи</h3>

              <p>
                Люди, древние существа и те,
                чья кровь хранит следы старого мира.
              </p>

              <div className="yami-chapter__footer">
                <span>Изучить народы</span>
                <span>↗</span>
              </div>
            </div>
          </Link>

          <Link
            href="/rules/"
            className="yami-chapter"
          >
            <span className="yami-chapter__number">
              第三章 · 03
            </span>

            <div className="yami-chapter__content">
              <h3>Законы мира</h3>

              <p>
                Правила, испытания, сражения
                и основы жизни в проклятой империи.
              </p>

              <div className="yami-chapter__footer">
                <span>Изучить правила</span>
                <span>↗</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Подвал */}
      <footer className="yami-footer">
        <span className="yami-footer__name">
          YAMI NO TEIKOKU
        </span>

        <span>
          Хроники проклятой империи
        </span>

        <span>闇の帝国</span>
      </footer>
    </main>
  );
}
