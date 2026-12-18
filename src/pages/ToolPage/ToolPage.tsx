import { Suspense } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getToolById } from '@/data/tools';
import { toolComponents } from '@/features/tools/registry';
import { NotFoundPage } from '@/pages/NotFoundPage';
import './ToolPage.css';

export function ToolPage() {
  const { toolId } = useParams();
  const tool = toolId ? getToolById(toolId) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  const ToolComponent = toolComponents[tool.id];

  return (
    <section className="tool-page">
      <Link to="/" className="tool-page__back">
        <ChevronLeft aria-hidden="true" size={20} />
        Volver
      </Link>

      <header className="tool-page__intro">
        <h1 className="tool-page__title">{tool.name}</h1>
        <p className="tool-page__lead">{tool.description}</p>
      </header>

      {ToolComponent ? (
        <Suspense fallback={<p role="status">Cargando herramienta…</p>}>
          <ToolComponent />
        </Suspense>
      ) : (
        <p className="tool-page__soon">Esta herramienta estará disponible pronto.</p>
      )}
    </section>
  );
}
