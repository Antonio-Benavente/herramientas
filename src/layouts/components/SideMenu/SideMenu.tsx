import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { createSearchParams, NavLink, useNavigate } from 'react-router-dom';
import { Search, SearchX } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ToolIcon } from '@/components/common/ToolIcon';
import { categories } from '@/data/categories';
import { tools } from '@/data/tools';
import { filterTools } from '@/features/search';
import { truncateText } from '@/utils/text';
import './SideMenu.css';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function getLinkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'side-menu__link side-menu__link--active' : 'side-menu__link';
}

function SideMenuPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(
    () => filterTools(tools, { query, category: null, searchIn: 'name' }),
    [query],
  );
  const hasQuery = query.trim() !== '';

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Bloquear el scroll del fondo
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Mover el foco al abrir y devolverlo al cerrar
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    searchRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  function goToHome() {
    navigate({
      pathname: '/',
      search: createSearchParams({ q: query.trim() }).toString(),
    });
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (hasQuery) goToHome();
  }

  function handleClear() {
    setQuery('');
    searchRef.current?.focus();
  }

  return (
    <>
      <div className="side-menu__backdrop" onClick={onClose} aria-hidden="true" />
      <nav id="side-menu" className="side-menu" aria-label="Menú principal">
        <form className="side-menu__search" role="search" onSubmit={handleSubmit}>
          <Search aria-hidden="true" size={20} />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar herramienta"
            aria-label="Buscar herramienta"
          />
        </form>

        <p className="sr-only" role="status">
          {results.length === 0
            ? 'Sin resultados'
            : results.length === 1
              ? '1 herramienta encontrada'
              : `${results.length} herramientas encontradas`}
        </p>

        <NavLink to="/" end className={getLinkClass} onClick={onClose}>
          Inicio
        </NavLink>

        {results.length === 0 ? (
          <EmptyState
            compact
            icon={<SearchX aria-hidden="true" size={24} />}
            title="Sin resultados"
            description={`No encontramos herramientas para “${truncateText(query, 30)}”.`}
            actions={
              <>
                {hasQuery && (
                  <button type="button" onClick={goToHome}>
                    Buscar también en descripciones
                  </button>
                )}
                <button type="button" onClick={handleClear}>
                  Limpiar búsqueda
                </button>
              </>
            }
          />
        ) : (
          categories.map((category) => {
            const items = results.filter((tool) => tool.category === category.id);
            if (items.length === 0) return null;

            return (
              <section key={category.id} className="side-menu__group">
                <h2 className="side-menu__category">{category.name}</h2>
                <ul className="side-menu__list">
                  {items.map((tool) => (
                    <li key={tool.id}>
                      <NavLink to={tool.path} className={getLinkClass} onClick={onClose}>
                        <ToolIcon name={tool.icon} />
                        <span>{tool.name}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        )}
      </nav>
    </>
  );
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  if (!isOpen) return null;
  return <SideMenuPanel onClose={onClose} />;
}
