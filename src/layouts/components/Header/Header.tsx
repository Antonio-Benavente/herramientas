import { ToolCase, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Header.css';

interface HeaderProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

export function Header({ isMenuOpen, onToggleMenu }: HeaderProps) {
  return (
    <header className="header">
      <Link to="/" className="header__brand">
        <ToolCase aria-hidden="true" size={26} />
        <span>Herramientas</span>
      </Link>

      <button
        type="button"
        className="header__menu-button"
        aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={isMenuOpen}
        aria-controls="side-menu"
        onClick={onToggleMenu}
      >
        {isMenuOpen ? (
          <X aria-hidden="true" size={28} />
        ) : (
          <Menu aria-hidden="true" size={28} />
        )}
      </button>
    </header>
  );
}
