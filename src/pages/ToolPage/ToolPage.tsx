import { Link, useParams } from 'react-router-dom';
import { getToolById } from '@/data/tools';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ToolPage() {
  const { toolId } = useParams();
  const tool = toolId ? getToolById(toolId) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  return (
    <section>
      <Link to="/">‹ Volver</Link>
      <h1>{tool.name}</h1>
      <p>{tool.description}</p>
    </section>
  );
}
