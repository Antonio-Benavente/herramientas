import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section>
      <p>404</p>
      <h1>Página no encontrada</h1>
      <p>
        La página que buscas no existe o fue movida. Revisa la dirección o vuelve al
        inicio.
      </p>
      <Link to="/">Inicio</Link>
    </section>
  );
}
