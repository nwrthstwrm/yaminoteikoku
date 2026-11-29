
import Link from "next/link";
import { sections } from "@/data/sections";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <span className="sidebar-label">
          СОДЕРЖАНИЕ
        </span>

        <span className="sidebar-line" />
      </div>

      <nav className="sidebar-nav">
        {sections.map((section) => (
          <Link
            key={section.id}
            href={
              section.id === "races"
                ? "/races/"
                : section.id === "classes"
                  ? "/classes/"
                  : section.href
            }
            className="sidebar-link"
          >
            <span className="sidebar-icon">
              {section.icon}
            </span>

            <span>{section.title}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-note">
        <span className="sidebar-note-symbol">
          ❧
        </span>

        <p>
          Не всякое знание
          <br />
          должно быть открыто.
        </p>

        <span className="sidebar-note-caption">
          — Из записей архивариуса
        </span>
      </div>
    </aside>
  );
}
