import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ToolIcon } from '@/components/common/ToolIcon';
import { categories } from '@/data/categories';
import { getToolsByCategory } from '@/data/tools';
import './SideMenu.css';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function getLinkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'side-menu__link side-menu__link--active' : 'side-menu__link';
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  // Cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Bloquear el scroll del fondo
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Mover el foco al abrir y devolverlo al cerrar
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    searchRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className="side-menu__backdrop" onClick={onClose} aria-hidden="true" />
      <nav id="side-menu" className="side-menu" aria-label="Menú principal">
        <div className="side-menu__search">
          <Search aria-hidden="true" size={20} />
          <input
            ref={searchRef}
            type="search"
            placeholder="Buscar herramienta"
            aria-label="Buscar herramienta"
          />
        </div>

        <NavLink to="/" end className={getLinkClass} onClick={onClose}>
          Inicio
        </NavLink>

        {categories.map((category) => (
          <section key={category.id} className="side-menu__group">
            <h2 className="side-menu__category">{category.name}</h2>
            <ul className="side-menu__list">
              {getToolsByCategory(category.id).map((tool) => (
                <li key={tool.id}>
                  <NavLink to={tool.path} className={getLinkClass} onClick={onClose}>
                    <ToolIcon name={tool.icon} />
                    <span>{tool.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </>
  );
}
