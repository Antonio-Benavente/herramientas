import { useState } from 'react';
import { Download, Eye, EyeOff, QrCode } from 'lucide-react';
import {
  buildUrl,
  buildWifi,
  DEFAULT_WIFI,
  QR_TYPES,
  type QrType,
  type WifiData,
} from './qrContent';
import { DEFAULT_QR_OPTIONS, MAX_TEXT_LENGTH, SIZES } from './qrOptions';
import { useQrCode } from './useQrCode';
import './QrGenerator.css';

function isTooLight(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 140;
}

export function QrGenerator() {
  const [type, setType] = useState<QrType>('url');
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [wifi, setWifi] = useState(DEFAULT_WIFI);
  const [showPassword, setShowPassword] = useState(false);
  const [style, setStyle] = useState(DEFAULT_QR_OPTIONS);

  const content = { url: buildUrl(url), wifi: buildWifi(wifi), text }[type];
  const { dataUrl, failed } = useQrCode({ ...style, text: content });

  return (
    <div className="qr-generator">
      <section className="qr-panel" aria-labelledby="qr-settings-title">
        <h2 id="qr-settings-title" className="qr-panel__title">
          Ajustes
        </h2>

        <div className="qr-row">
          <label htmlFor="qr-type">Tipo:</label>
          <select
            id="qr-type"
            className="qr-input qr-input--inline"
            value={type}
            onChange={(event) => setType(event.target.value as QrType)}
          >
            {QR_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {type === 'url' && (
          <>
            <label htmlFor="qr-url">Dirección:</label>
            <input
              id="qr-url"
              className="qr-input"
              type="url"
              maxLength={MAX_TEXT_LENGTH}
              placeholder="https://ejemplo.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
          </>
        )}

        {type === 'text' && (
          <>
            <label htmlFor="qr-text">Texto:</label>
            <textarea
              id="qr-text"
              className="qr-input"
              rows={4}
              maxLength={MAX_TEXT_LENGTH}
              placeholder="Escribe tu texto"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <p className="qr-hint">
              {text.length} / {MAX_TEXT_LENGTH}
            </p>
          </>
        )}

        {type === 'wifi' && (
          <>
            <label htmlFor="qr-ssid">Nombre de la red:</label>
            <input
              id="qr-ssid"
              className="qr-input"
              maxLength={32}
              value={wifi.ssid}
              onChange={(event) => setWifi({ ...wifi, ssid: event.target.value })}
            />

            <label htmlFor="qr-security">Seguridad:</label>
            <select
              id="qr-security"
              className="qr-input"
              value={wifi.security}
              onChange={(event) =>
                setWifi({ ...wifi, security: event.target.value as WifiData['security'] })
              }
            >
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Sin contraseña</option>
            </select>

            {wifi.security !== 'nopass' && (
              <>
                <label htmlFor="qr-password">Contraseña:</label>
                <div className="qr-password">
                  <input
                    id="qr-password"
                    className="qr-input"
                    type={showPassword ? 'text' : 'password'}
                    maxLength={63}
                    autoComplete="off"
                    value={wifi.password}
                    onChange={(event) =>
                      setWifi({ ...wifi, password: event.target.value })
                    }
                  />
                  <button
                    type="button"
                    className="qr-eye"
                    aria-label={
                      showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                    onClick={() => setShowPassword((shown) => !shown)}
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" size={20} />
                    ) : (
                      <Eye aria-hidden="true" size={20} />
                    )}
                  </button>
                </div>
              </>
            )}

            <div>
              <label className="qr-check">
                <input
                  type="checkbox"
                  checked={wifi.hidden}
                  aria-describedby="qr-hidden-hint"
                  onChange={(event) => setWifi({ ...wifi, hidden: event.target.checked })}
                />
                Red oculta
              </label>
              <p id="qr-hidden-hint" className="qr-hint">
                Márcala solo si tu red no aparece en la lista de Wi-Fi del móvil.
              </p>
            </div>
          </>
        )}

        <div className="qr-row">
          <label htmlFor="qr-color">Color:</label>
          <input
            id="qr-color"
            className="qr-color"
            type="color"
            value={style.color}
            onChange={(event) => setStyle({ ...style, color: event.target.value })}
          />
        </div>
        {isTooLight(style.color) && (
          <p className="qr-hint" role="status">
            Ese color es muy claro y el código podría no escanearse.
          </p>
        )}

        <p id="qr-size-label">Tamaño de descarga:</p>
        <div className="qr-sizes" role="group" aria-labelledby="qr-size-label">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={style.size === size ? 'qr-size qr-size--active' : 'qr-size'}
              aria-pressed={style.size === size}
              onClick={() => setStyle({ ...style, size })}
            >
              {size} px
            </button>
          ))}
        </div>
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
                {failed
                  ? 'No se pudo crear el código.'
                  : 'Completa los datos para ver tu QR.'}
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
