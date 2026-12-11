import { Link, Outlet } from 'react-router-dom';
import './MainLayout.css';

export function MainLayout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <Link to="/" className="layout__brand">
          Herramientas
        </Link>
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}
