import {
  ArrowLeftRight,
  CircleDollarSign,
  KeyRound,
  QrCode,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  password: KeyRound,
  qr: QrCode,
  units: ArrowLeftRight,
  money: CircleDollarSign,
};

interface ToolIconProps {
  name: string;
  size?: number;
}

export function ToolIcon({ name, size = 20 }: ToolIconProps) {
  const Icon = icons[name] ?? Wrench;
  return <Icon aria-hidden="true" size={size} />;
}
