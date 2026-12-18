import {
  CHARACTER_SETS,
  MAX_LENGTH,
  MIN_LENGTH,
  type PasswordOptions,
} from './passwordOptions';

type SetKey = keyof typeof CHARACTER_SETS;

const SET_KEYS: SetKey[] = ['lowercase', 'uppercase', 'numbers', 'symbols'];

/** Número entero aleatorio de 0 a max - 1, sin sesgo. */
function randomInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

function pick(characters: string): string {
  return characters[randomInt(characters.length)];
}

function shuffle(items: string[]): string[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generatePassword(options: PasswordOptions): string {
  const activeSets = SET_KEYS.filter((key) => options[key]).map(
    (key) => CHARACTER_SETS[key],
  );

  if (activeSets.length === 0) {
    throw new Error('Activa al menos un tipo de carácter.');
  }

  const length = Math.min(Math.max(Math.round(options.length), MIN_LENGTH), MAX_LENGTH);
  const allCharacters = activeSets.join('');

  // Un carácter de cada tipo activo, para garantizar que todos aparezcan
  const characters = activeSets.map(pick);

  while (characters.length < length) {
    characters.push(pick(allCharacters));
  }

  return shuffle(characters).join('');
}
