import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export const toolComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  'password-generator': lazy(() =>
    import('./password-generator').then((module) => ({
      default: module.PasswordGenerator,
    })),
  ),
};
