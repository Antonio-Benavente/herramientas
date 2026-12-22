import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import type { QrOptions } from './qrOptions';

interface Result {
  key: string;
  dataUrl: string;
  failed: boolean;
}

export function useQrCode({ text, size, color }: QrOptions) {
  const [result, setResult] = useState<Result>({ key: '', dataUrl: '', failed: false });
  const content = text.trim();
  const key = JSON.stringify([content, size, color]);

  useEffect(() => {
    if (!content) return;
    let cancelled = false;

    QRCode.toDataURL(content, {
      width: size,
      margin: 2,
      color: { dark: color, light: '#ffffff' },
    })
      .then((dataUrl) => {
        if (!cancelled) setResult({ key, dataUrl, failed: false });
      })
      .catch(() => {
        if (!cancelled) setResult({ key, dataUrl: '', failed: true });
      });

    return () => {
      cancelled = true;
    };
  }, [content, size, color, key]);

  const isCurrent = content !== '' && result.key === key;

  return {
    dataUrl: isCurrent ? result.dataUrl : '',
    failed: isCurrent && result.failed,
  };
}
