
"use client";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function Search({
  value,
  onChange,
}: SearchProps) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>

      <input
        className="search-input"
        type="search"
        placeholder="Найти знания в архиве..."
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        aria-label="Поиск по архиву"
      />

      <span className="search-shortcut">
        ПОИСК
      </span>
    </div>
  );
}
