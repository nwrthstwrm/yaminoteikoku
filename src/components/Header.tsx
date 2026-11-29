
export default function Header() {
  return (
    <header className="header">
      <a href="./" className="brand">
        <span className="brand-symbol">☯</span>

        <span className="brand-text">
          <span className="brand-title">
            YAMI NO TEIKOKU
          </span>

          <span className="brand-subtitle">
            Архив проклятых знаний
          </span>
        </span>
      </a>

      <nav className="header-nav">
        <a href="#sections">Библиотека</a>
        <a href="#about">О мире</a>
      </nav>

      <div className="header-mark">
        <span className="header-mark-dot" />
        <span>ЗАПИСИ АРХИВА</span>
      </div>
    </header>
  );
}
