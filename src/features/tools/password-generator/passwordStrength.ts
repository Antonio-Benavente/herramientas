import { CHARACTER_SETS, type PasswordOptions } from './passwordOptions';

export type StrengthLevel = 1 | 2 | 3;

export interface PasswordStrength {
  level: StrengthLevel;
  label: 'Débil' | 'Media' | 'Fuerte';
  bits: number;
}

const WEAK_BELOW = 60;
const STRONG_FROM = 80;

function getPoolSize(options: PasswordOptions): number {
  let size = 0;
  if (options.lowercase) size += CHARACTER_SETS.lowercase.length;
  if (options.uppercase) size += CHARACTER_SETS.uppercase.length;
  if (options.numbers) size += CHARACTER_SETS.numbers.length;
  if (options.symbols) size += CHARACTER_SETS.symbols.length;
  return size;
}

export function getPasswordStrength(options: PasswordOptions): PasswordStrength {
  const poolSize = getPoolSize(options);
  const bits = poolSize > 1 ? Math.round(options.length * Math.log2(poolSize)) : 0;

  if (bits < WEAK_BELOW) return { level: 1, label: 'Débil', bits };
  if (bits < STRONG_FROM) return { level: 2, label: 'Media', bits };
  return { level: 3, label: 'Fuerte', bits };
}
