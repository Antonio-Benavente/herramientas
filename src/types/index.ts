export type CategoryId = 'security' | 'codes' | 'converters';

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  icon: string;
  path: string;
}
