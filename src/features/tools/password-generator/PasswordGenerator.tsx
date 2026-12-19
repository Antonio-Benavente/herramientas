import { useState } from 'react';
import { Check, Copy, RefreshCw } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { MAX_LENGTH, MIN_LENGTH } from './passwordOptions';
import { StrengthMeter } from './StrengthMeter';
import { usePasswordGenerator, type CharacterOption } from './usePasswordGenerator';
import './PasswordGenerator.css';

const CHARACTER_LABELS: { key: CharacterOption; label: string }[] = [
  { key: 'lowercase', label: 'Minúsculas' },
  { key: 'uppercase', label: 'Mayúsculas' },
  { key: 'numbers', label: 'Números' },
  { key: 'symbols', label: 'Especiales' },
];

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
  const { status, copiedText, copy } = useCopyToClipboard();
  const [lengthDraft, setLengthDraft] = useState(String(options.length));

  const isCurrent = copiedText === password;
  const showCopied = status === 'copied' && isCurrent;
  const showError = status === 'error' && isCurrent;

  function handleLengthChange(value: string) {
    setLengthDraft(value);
    const number = Number(value);
    const isValid =
      value !== '' &&
      Number.isInteger(number) &&
      number >= MIN_LENGTH &&
      number <= MAX_LENGTH;
    if (isValid && number !== options.length) setLength(number);
  }

  function handleLengthBlur() {
    const number = Number(lengthDraft);
    if (lengthDraft === '' || !Number.isFinite(number)) {
      setLengthDraft(String(options.length));
      return;
    }
    const clamped = Math.min(Math.max(Math.round(number), MIN_LENGTH), MAX_LENGTH);
    setLengthDraft(String(clamped));
    if (clamped !== options.length) setLength(clamped);
  }

  return (
    <div className="password-generator">
      <section className="pg-panel" aria-labelledby="pg-password-title">
        <h2 id="pg-password-title" className="pg-panel__title">
          Contraseña
        </h2>

        <div className="pg-password">
          <p className="pg-password__field">{password}</p>
          <button
            type="button"
            className={
              showCopied ? 'pg-icon-button pg-icon-button--done' : 'pg-icon-button'
            }
            aria-label="Copiar contraseña"
            onClick={() => copy(password)}
          >
            {showCopied ? (
              <Check aria-hidden="true" size={22} />
            ) : (
              <Copy aria-hidden="true" size={22} />
            )}
          </button>
        </div>

        <p className="pg-copy-status" role="status">
          {showCopied && 'Copiado al portapapeles'}
          {showError && 'No se pudo copiar. Selecciona la contraseña y cópiala a mano.'}
        </p>

        <StrengthMeter level={strength.level} label={strength.label} />

        <button type="button" className="pg-generate" onClick={regenerate}>
          <RefreshCw aria-hidden="true" size={20} />
          Generar contraseña
        </button>
      </section>

      <section className="pg-panel" aria-labelledby="pg-settings-title">
        <h2 id="pg-settings-title" className="pg-panel__title">
          Ajustes
        </h2>

        <div className="pg-row">
          <label htmlFor="pg-length">Longitud:</label>
          <input
            id="pg-length"
            className="pg-length"
            type="number"
            inputMode="numeric"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={lengthDraft}
            onChange={(event) => handleLengthChange(event.target.value)}
            onBlur={handleLengthBlur}
          />
        </div>

        <p id="pg-characters-label" className="pg-label">
          Caracteres:
        </p>
        <div className="pg-options" role="group" aria-labelledby="pg-characters-label">
          {CHARACTER_LABELS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className={options[key] ? 'pg-option pg-option--active' : 'pg-option'}
              aria-pressed={options[key]}
              aria-disabled={lockedOption === key}
              aria-describedby={lockedOption === key ? 'pg-locked-hint' : undefined}
              onClick={() => toggleCharacter(key)}
            >
              {options[key] && <Check aria-hidden="true" size={18} />}
              {label}
            </button>
          ))}
        </div>

        {lockedOption && (
          <p id="pg-locked-hint" className="pg-hint">
            Debe quedar al menos un tipo de carácter activo.
          </p>
        )}
      </section>
    </div>
  );
}
