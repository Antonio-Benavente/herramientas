import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToolIcon } from '@/components/common/ToolIcon';
import type { Tool } from '@/types';
import './ToolCard.css';

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link to={tool.path} className="tool-card">
      <h2 className="tool-card__title">
        <ToolIcon name={tool.icon} size={22} />
        <span>{tool.name}</span>
      </h2>
      <p className="tool-card__description">{tool.description}</p>
      <span className="tool-card__action" aria-hidden="true">
        Abrir herramienta
        <ArrowRight size={18} />
      </span>
    </Link>
  );
}
