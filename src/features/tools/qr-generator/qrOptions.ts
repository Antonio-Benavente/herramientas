export interface QrOptions {
  text: string;
  size: number;
  color: string;
}

export const MAX_TEXT_LENGTH = 500;
export const SIZES = [256, 512, 1024];

export const DEFAULT_QR_OPTIONS: QrOptions = {
  text: '',
  size: 512,
  color: '#191919',
};
