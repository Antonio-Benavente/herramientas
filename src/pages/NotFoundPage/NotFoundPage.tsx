import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">Página no encontrada</h1>
      <p className="not-found__text">
        La página que buscas no existe o fue movida. Revisa la dirección o vuelve al
        inicio.
      </p>
      <Link to="/" className="not-found__button">
        <Home aria-hidden="true" size={20} />
        Inicio
      </Link>
    </section>
  );
}
