import { normalizeText } from '@/utils/text';
import type { CategoryId, Tool } from '@/types';

interface FilterOptions {
  query: string;
  category: CategoryId | null;
}

export function filterTools(tools: Tool[], { query, category }: FilterOptions): Tool[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);

  return tools.filter((tool) => {
    if (category && tool.category !== category) return false;

    const text = normalizeText(`${tool.name} ${tool.description}`);
    return words.every((word) => text.includes(word));
  });
}
