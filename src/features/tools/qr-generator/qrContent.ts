export type QrType = 'url' | 'wifi' | 'text';

export interface WifiData {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export const QR_TYPES: { value: QrType; label: string }[] = [
  { value: 'url', label: 'URL' },
  { value: 'text', label: 'Texto' },
  { value: 'wifi', label: 'Wi-Fi' },
];

export const DEFAULT_WIFI: WifiData = {
  ssid: '',
  password: '',
  security: 'WPA',
  hidden: false,
};

export function buildUrl(value: string): string {
  const url = value.trim();
  if (!url) return '';
  return /^([a-z][a-z\d+.-]*:\/\/|mailto:|tel:)/i.test(url) ? url : `https://${url}`;
}

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifi({ ssid, password, security, hidden }: WifiData): string {
  const isOpen = security === 'nopass';
  if (!ssid || (!isOpen && !password)) return '';

  const pass = isOpen ? '' : `P:${escapeWifi(password)};`;
  const hiddenFlag = hidden ? 'H:true;' : '';
  return `WIFI:T:${security};S:${escapeWifi(ssid)};${pass}${hiddenFlag};`;
}
