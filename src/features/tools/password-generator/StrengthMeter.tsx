import type { ReactNode } from 'react';
import type { StrengthLevel } from './passwordStrength';

const LEVEL_CLASS = { 1: 'weak', 2: 'medium', 3: 'strong' } as const;

interface StrengthMeterProps {
  level: StrengthLevel;
  label: string;
  aside?: ReactNode;
}

export function StrengthMeter({ level, label, aside }: StrengthMeterProps) {
  return (
    <div className="strength">
      <div className="strength__bars" aria-hidden="true">
        {[1, 2, 3].map((position) => (
          <i
            key={position}
            className={
              position <= level
                ? `strength__bar strength__bar--${LEVEL_CLASS[level]}`
                : 'strength__bar'
            }
          />
        ))}
      </div>
      <div className="strength__row">
        <p className="strength__label" role="status">
          Fortaleza: {label}
        </p>
        <p className="strength__aside" role="status">
          {aside}
        </p>
      </div>
    </div>
  );
}
