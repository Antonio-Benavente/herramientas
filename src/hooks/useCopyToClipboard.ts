import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'error';

export function useCopyToClipboard(resetAfter = 2000) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const [copiedText, setCopiedText] = useState('');
  const timeoutRef = useRef<number | undefined>(undefined);

  const copy = useCallback(
    async (text: string) => {
      window.clearTimeout(timeoutRef.current);
      setCopiedText(text);
      try {
        await navigator.clipboard.writeText(text);
        setStatus('copied');
      } catch {
        setStatus('error');
      }
      timeoutRef.current = window.setTimeout(() => setStatus('idle'), resetAfter);
    },
    [resetAfter],
  );

  // Limpiar el temporizador si el componente se desmonta
  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  return { status, copiedText, copy };
}
