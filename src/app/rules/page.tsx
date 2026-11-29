
export default function RulesPage() {
  return (
    <main className="page-content rules-page">
      <nav className="breadcrumbs">
        <a href="/">Главная</a>
        <span> / </span>
        <span>Правила</span>
      </nav>

      <header className="rules-hero">
        <p className="page-eyebrow">YAMI NO TEIKOKU · CODEX</p>
        <h1>Правила игры</h1>
        <p className="page-description">
          Основные правила кампании. Здесь собраны принципы,
          которые помогут игрокам ориентироваться в мире,
          боях и проверках.
        </p>
      </header>

      <section className="rules-section">
        <h2>Основы игры</h2>
        <p>
          Игра построена вокруг повествования, решений персонажей
          и бросков кубиков. Мастер описывает мир и последствия
          действий, а игроки решают, как поступают их персонажи.
        </p>
      </section>

      <section className="rules-section">
        <h2>Проверки</h2>
        <p>
          Когда исход действия не очевиден, мастер может попросить
          игрока совершить проверку. Результат определяется броском
          кубика и подходящим модификатором.
        </p>
      </section>

      <section className="rules-section">
        <h2>Бои</h2>
        <p>
          Во время боя участники действуют по очереди. В свой ход
          персонаж может перемещаться, атаковать, использовать
          способность или взаимодействовать с окружением.
        </p>
      </section>

      <section className="rules-section">
        <h2>Главный принцип</h2>
        <p>
          Правила нужны для поддержки истории. Если возникает
          спорная ситуация, мастер принимает решение, которое
          сохраняет честность игры и интерес повествования.
        </p>
      </section>
    </main>
  );
}
