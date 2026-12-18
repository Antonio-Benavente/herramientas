import { useRef } from 'react';
import { Filter, Search, SearchX } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ToolCard } from '@/components/common/ToolCard';
import { categories } from '@/data/categories';
import { useToolFilters } from '@/features/search';
import { truncateText } from '@/utils/text';
import './HomePage.css';

export function HomePage() {
  const { query, category, results, setQuery, setCategory, clearQuery } =
    useToolFilters();
  const searchRef = useRef<HTMLInputElement>(null);

  const activeCategory = categories.find((item) => item.id === category);
  const hasQuery = query.trim() !== '';
  const shownQuery = truncateText(query);

  function getEmptyMessage(): string {
    if (hasQuery && activeCategory) {
      return `No encontramos herramientas en ${activeCategory.name} para “${shownQuery}”.`;
    }
    if (hasQuery) {
      return `No encontramos herramientas para “${shownQuery}”.`;
    }
    return `Aún no hay herramientas en ${activeCategory?.name ?? 'esta categoría'}.`;
  }

  function handleClearQuery() {
    clearQuery();
    searchRef.current?.focus();
  }

  return (
    <section className="home">
      <header className="home__intro">
        <h1 className="home__title">Herramientas disponibles</h1>
        <p className="home__lead">
          Utilidades sencillas para convertir, crear y resolver tareas.
        </p>
      </header>

      <div className="home__search">
        <Search aria-hidden="true" size={20} />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="¿Qué necesitas hacer?"
          aria-label="Buscar herramienta"
        />
      </div>

      <div className="home__filters" role="group" aria-label="Filtrar por categoría">
        <Filter aria-hidden="true" size={20} />
        <button
          type="button"
          className={category === null ? 'home__chip home__chip--active' : 'home__chip'}
          aria-pressed={category === null}
          onClick={() => setCategory(null)}
        >
          Todos
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              category === item.id ? 'home__chip home__chip--active' : 'home__chip'
            }
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        {results.length === 0
          ? 'Sin resultados'
          : results.length === 1
            ? '1 herramienta encontrada'
            : `${results.length} herramientas encontradas`}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon={<SearchX aria-hidden="true" size={32} />}
          title="Sin resultados"
          description={getEmptyMessage()}
          actions={
            <>
              {hasQuery && (
                <button type="button" onClick={handleClearQuery}>
                  Limpiar búsqueda
                </button>
              )}
              {activeCategory && (
                <button type="button" onClick={() => setCategory(null)}>
                  Ver en todas las categorías
                </button>
              )}
            </>
          }
        />
      ) : (
        <ul className="home__grid">
          {results.map((tool) => (
            <li key={tool.id}>
              <ToolCard tool={tool} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
