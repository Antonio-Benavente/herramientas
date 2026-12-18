import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories } from '@/data/categories';
import { tools } from '@/data/tools';
import type { CategoryId } from '@/types';
import { filterTools } from './filterTools';

const QUERY_PARAM = 'q';
const CATEGORY_PARAM = 'categoria';

function parseCategory(value: string | null): CategoryId | null {
  return categories.find((category) => category.id === value)?.id ?? null;
}

export function useToolFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get(QUERY_PARAM) ?? '';
  const category = parseCategory(searchParams.get(CATEGORY_PARAM));

  const updateParams = useCallback(
    (changes: Record<string, string | null>, replace: boolean) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          for (const [key, value] of Object.entries(changes)) {
            if (value) next.set(key, value);
            else next.delete(key);
          }
          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  const setQuery = useCallback(
    (value: string) => updateParams({ [QUERY_PARAM]: value }, true),
    [updateParams],
  );

  const setCategory = useCallback(
    (value: CategoryId | null) => updateParams({ [CATEGORY_PARAM]: value }, false),
    [updateParams],
  );

  const clearQuery = useCallback(() => setQuery(''), [setQuery]);

  const clearAll = useCallback(
    () => updateParams({ [QUERY_PARAM]: null, [CATEGORY_PARAM]: null }, true),
    [updateParams],
  );

  const results = useMemo(
    () => filterTools(tools, { query, category }),
    [query, category],
  );

  return { query, category, results, setQuery, setCategory, clearQuery, clearAll };
}
