import { useCallback, useMemo, useState } from 'react';
import { generatePassword } from './generatePassword';
import {
  DEFAULT_OPTIONS,
  MAX_LENGTH,
  MIN_LENGTH,
  type PasswordOptions,
} from './passwordOptions';
import { getPasswordStrength } from './passwordStrength';

export type CharacterOption = 'lowercase' | 'uppercase' | 'numbers' | 'symbols';

const CHARACTER_OPTIONS: CharacterOption[] = [
  'lowercase',
  'uppercase',
  'numbers',
  'symbols',
];

interface State {
  options: PasswordOptions;
  password: string;
}

function clampLength(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_OPTIONS.length;
  return Math.min(Math.max(Math.round(value), MIN_LENGTH), MAX_LENGTH);
}

function getActiveOptions(options: PasswordOptions): CharacterOption[] {
  return CHARACTER_OPTIONS.filter((key) => options[key]);
}

export function usePasswordGenerator() {
  const [state, setState] = useState<State>(() => ({
    options: DEFAULT_OPTIONS,
    password: generatePassword(DEFAULT_OPTIONS),
  }));

  const { options, password } = state;

  const strength = useMemo(() => getPasswordStrength(options), [options]);

  // Si solo queda un tipo activo, ese es el que no se puede apagar
  const lockedOption = useMemo<CharacterOption | null>(() => {
    const active = getActiveOptions(options);
    return active.length === 1 ? active[0] : null;
  }, [options]);

  const regenerate = useCallback(() => {
    setState((previous) => ({
      ...previous,
      password: generatePassword(previous.options),
    }));
  }, []);

  const setLength = useCallback((value: number) => {
    setState((previous) => {
      const nextOptions = { ...previous.options, length: clampLength(value) };
      return { options: nextOptions, password: generatePassword(nextOptions) };
    });
  }, []);

  const toggleCharacter = useCallback((key: CharacterOption) => {
    setState((previous) => {
      const isActive = previous.options[key];
      if (isActive && getActiveOptions(previous.options).length === 1) {
        return previous;
      }
      const nextOptions = { ...previous.options, [key]: !isActive };
      return { options: nextOptions, password: generatePassword(nextOptions) };
    });
  }, []);

  return {
    options,
    password,
    strength,
    lockedOption,
    regenerate,
    setLength,
    toggleCharacter,
  };
}
