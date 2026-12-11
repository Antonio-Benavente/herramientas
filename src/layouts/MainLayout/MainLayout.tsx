import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/layouts/components/Header';
import './MainLayout.css';

export function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="layout">
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((open) => !open)}
      />
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}
