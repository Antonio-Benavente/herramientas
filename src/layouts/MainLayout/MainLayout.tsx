import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/layouts/components/Header';
import { SideMenu } from '@/layouts/components/SideMenu';
import './MainLayout.css';

export function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((open) => !open), []);

  return (
    <div className="layout">
      <Header isMenuOpen={isMenuOpen} onToggleMenu={toggleMenu} />
      <SideMenu isOpen={isMenuOpen} onClose={closeMenu} />
      <main className="layout__main" inert={isMenuOpen}>
        <Outlet />
      </main>
    </div>
  );
}
