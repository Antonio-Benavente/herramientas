import { normalizeText } from '@/utils/text';
import type { CategoryId, Tool } from '@/types';

interface FilterOptions {
  query: string;
  category: CategoryId | null;
  searchIn?: 'name' | 'all';
}

export function filterTools(
  tools: Tool[],
  { query, category, searchIn = 'all' }: FilterOptions,
): Tool[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);

  return tools.filter((tool) => {
    if (category && tool.category !== category) return false;

    const source = searchIn === 'name' ? tool.name : `${tool.name} ${tool.description}`;
    const text = normalizeText(source);
    return words.every((word) => text.includes(word));
  });
}
