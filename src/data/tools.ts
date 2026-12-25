import type { CategoryId, Tool } from '@/types';

export const tools: Tool[] = [
  {
    id: 'password-generator',
    name: 'Generador de contraseñas',
    description:
      'Crea contraseñas seguras de manera aleatoria con números, mayúsculas, minúsculas y caracteres especiales.',
    category: 'security',
    icon: 'password',
    path: '/herramienta/password-generator',
  },
  {
    id: 'qr-generator',
    name: 'Generador QR',
    description: 'Crea códigos QR de enlaces, redes Wi-Fi y textos.',
    category: 'codes',
    icon: 'qr',
    path: '/herramienta/qr-generator',
  },
  {
    id: 'unit-converter',
    name: 'Conversor de unidades',
    description: 'Convierte longitud, peso, temperatura y más.',
    category: 'converters',
    icon: 'units',
    path: '/herramienta/unit-converter',
  },
  {
    id: 'money-converter',
    name: 'Conversor de monedas',
    description: 'Convierte monedas.',
    category: 'converters',
    icon: 'money',
    path: '/herramienta/money-converter',
  },
];

export function getToolById(id: string): Tool | undefined {
  return tools.find((tool) => tool.id === id);
}

export function getToolsByCategory(category: CategoryId): Tool[] {
  return tools.filter((tool) => tool.category === category);
}
