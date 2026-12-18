import { Filter, Search } from 'lucide-react';
import { ToolCard } from '@/components/common/ToolCard';
import { categories } from '@/data/categories';
import { tools } from '@/data/tools';
import './HomePage.css';

export function HomePage() {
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
          type="search"
          placeholder="¿Qué necesitas hacer?"
          aria-label="Buscar herramienta"
        />
      </div>

      <div className="home__filters" role="group" aria-label="Filtrar por categoría">
        <Filter aria-hidden="true" size={20} />
        <button
          type="button"
          className="home__chip home__chip--active"
          aria-pressed="true"
        >
          Todos
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="home__chip"
            aria-pressed="false"
          >
            {category.name}
          </button>
        ))}
      </div>

      <ul className="home__grid">
        {tools.map((tool) => (
          <li key={tool.id}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>
    </section>
  );
}
