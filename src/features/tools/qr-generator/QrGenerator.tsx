import { useState } from 'react';
import { Download, QrCode } from 'lucide-react';
import { DEFAULT_QR_OPTIONS, MAX_TEXT_LENGTH, SIZES } from './qrOptions';
import { useQrCode } from './useQrCode';
import './QrGenerator.css';

function isTooLight(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 140;
}

export function QrGenerator() {
  const [options, setOptions] = useState(DEFAULT_QR_OPTIONS);
  const { dataUrl, failed } = useQrCode(options);

  return (
    <div className="qr-generator">
      <section className="qr-panel" aria-labelledby="qr-settings-title">
        <h2 id="qr-settings-title" className="qr-panel__title">
          Ajustes
        </h2>

        <label htmlFor="qr-text">Texto o URL:</label>
        <textarea
          id="qr-text"
          className="qr-text"
          rows={4}
          maxLength={MAX_TEXT_LENGTH}
          placeholder="https://ejemplo.com"
          value={options.text}
          onChange={(event) => setOptions({ ...options, text: event.target.value })}
        />
        <p className="qr-hint">
          {options.text.length} / {MAX_TEXT_LENGTH}
        </p>

        <p id="qr-size-label">Tamaño de descarga:</p>
        <div className="qr-sizes" role="group" aria-labelledby="qr-size-label">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={options.size === size ? 'qr-size qr-size--active' : 'qr-size'}
              aria-pressed={options.size === size}
              onClick={() => setOptions({ ...options, size })}
            >
              {size} px
            </button>
          ))}
        </div>

        <div className="qr-row">
          <label htmlFor="qr-color">Color:</label>
          <input
            id="qr-color"
            className="qr-color"
            type="color"
            value={options.color}
            onChange={(event) => setOptions({ ...options, color: event.target.value })}
          />
        </div>
        {isTooLight(options.color) && (
          <p className="qr-hint" role="status">
            Ese color es muy claro y el código podría no escanearse.
          </p>
        )}
      </section>

      <section className="qr-panel" aria-labelledby="qr-result-title">
        <h2 id="qr-result-title" className="qr-panel__title">
          Código QR
        </h2>

        <div className="qr-preview">
          {dataUrl ? (
            <img src={dataUrl} alt="Código QR generado" />
          ) : (
            <div className="qr-preview__empty">
              <QrCode aria-hidden="true" size={64} />
              <p role="status">
                {failed ? 'No se pudo crear el código.' : 'Escribe algo para ver tu QR.'}
              </p>
            </div>
          )}
        </div>

        {dataUrl && (
          <a className="qr-download" href={dataUrl} download="codigo-qr.png">
            <Download aria-hidden="true" size={20} />
            Descargar PNG
          </a>
        )}
      </section>
    </div>
  );
}
