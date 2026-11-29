import SubclassCard from "@/components/SubclassCard";
import { subclasses } from "@/data/subclasses";

export default function SubclassesPage() {
  return (
    <main className="page-content">
      <header className="page-header">
        <p className="page-eyebrow">Пути мастерства</p>

        <h1>Подклассы</h1>

        <p className="page-description">
          Узкие пути развития персонажа. Подкласс определяет
          особые способности, стиль боя и место героя в мире.
        </p>
      </header>

      <div className="subclass-grid">
        {subclasses.map((subclass) => (
          <SubclassCard
            key={`${subclass.classSlug}-${subclass.slug}`}
            subclass={subclass}
          />
        ))}
      </div>
    </main>
  );
}