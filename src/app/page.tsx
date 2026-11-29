
"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Search from "@/components/Search";
import SectionCard from "@/components/SectionCard";

import { sections } from "@/data/sections";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredSections = sections.filter(
    (section) => {
      const text = [
        section.title,
        section.description,
        section.count,
      ]
        .join(" ")
        .toLowerCase();

      return text.includes(search.toLowerCase());
    }
  );

  return (
    <main className="site-shell">
      <Header />

      <div className="page-layout">
        <Sidebar />

        <div className="main-content">
          <section className="hero">
            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              ХРОНИКИ ТЁМНОЙ ИМПЕРИИ
              <span className="eyebrow-line" />
            </div>

            <h1>
              Добро пожаловать
              <br />
              <span>в Империю Тьмы</span>
            </h1>

            <p className="hero-description">
              Здесь хранятся знания о мире, где
              проклятия обретают форму, древние
              боги пробуждаются, а судьба каждого
              смертного определяется его выбором.
            </p>

            <div className="hero-divider">
              <span />
              <span className="divider-symbol">✦</span>
              <span />
            </div>

            <p className="hero-quote">
              «Всякое проклятие начинается
              с человеческого сердца».
            </p>
          </section>

          <section
            className="library-section"
            id="sections"
          >
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">
                  БИБЛИОТЕКА
                </span>

                <h2>Знания архивариуса</h2>
              </div>

              <span className="section-number">
                01 / 08
              </span>
            </div>

            <Search
              value={search}
              onChange={setSearch}
            />

            <div className="cards-grid">
              {filteredSections.map((section) => (
                <SectionCard
                  key={section.id}
                  section={section}
                />
              ))}
            </div>

            {filteredSections.length === 0 && (
              <div className="empty-search">
                <span>☯</span>

                <p>
                  В архиве не найдено
                  подходящих записей.
                </p>
              </div>
            )}
          </section>

          <section
            className="about-section"
            id="about"
          >
            <span className="section-eyebrow">
              О МИРЕ
            </span>

            <h2>Мир на грани пробуждения</h2>

            <p>
              В эпоху древних кланов и забытых
              божеств человечество оказалось
              окружено силами, которые не
              способно понять.
            </p>

            <p>
              Одни ищут силу, другие — спасение.
              Но за пределами привычного мира
              уже шевелится нечто, желающее
              изменить саму природу существования.
            </p>
          </section>

          <footer className="footer">
            <span>YAMI NO TEIKOKU</span>

            <span>
              Создано для хроник Империи
            </span>
          </footer>
        </div>
      </div>
    </main>
  );
}
