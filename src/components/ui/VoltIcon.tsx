import {
  BadgeCheck,
  BatteryCharging,
  Building2,
  Check,
  Clock3,
  Cpu,
  Gauge,
  Mail,
  MapPin,
  PlugZap,
  ShieldCheck,
  Star,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  '◈': PlugZap,
  '★': Star,
  '▤': Cpu,
  '✓': Check,
  'ϟ': BatteryCharging,
  '◷': Clock3,
  '⚙': Gauge,
  '☼': Gauge,
  '▥': Building2,
  '✉': Mail,
  '☏': UsersRound,
  '→': Check,
  '✓︎': BadgeCheck,
  '♢': ShieldCheck,
  '⌖': MapPin,
};

export function VoltIcon({ icon, className = 'size-5' }: { icon: string; className?: string }) {
  const Icon = ICONS[icon] ?? PlugZap;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.8} />;
}
