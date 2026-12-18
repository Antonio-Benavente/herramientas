import { MAX_LENGTH, MIN_LENGTH } from './passwordOptions';
import { usePasswordGenerator } from './usePasswordGenerator';

export function PasswordGenerator() {
  const {
    options,
    password,
    strength,
    lockedOption,
    regenerate,
    setLength,
    toggleCharacter,
  } = usePasswordGenerator();

  return (
    <div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem' }}>{password}</p>
      <p>
        {strength.label} ({strength.bits} bits)
      </p>
      <button type="button" onClick={regenerate}>
        Generar
      </button>
      <p>
        <label>
          Longitud:{' '}
          <input
            type="number"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={options.length}
            onChange={(event) => setLength(Number(event.target.value))}
          />
        </label>
      </p>
      {(['lowercase', 'uppercase', 'numbers', 'symbols'] as const).map((key) => (
        <label key={key} style={{ display: 'block' }}>
          <input
            type="checkbox"
            checked={options[key]}
            onChange={() => toggleCharacter(key)}
          />{' '}
          {key} {lockedOption === key ? '(bloqueado)' : ''}
        </label>
      ))}
    </div>
  );
}
