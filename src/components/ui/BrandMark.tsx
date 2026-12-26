import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandMarkProps {
  className?: string;
  tone?: 'dark' | 'light';
  onClick?: () => void;
}

export function BrandMark({
  className = '',
  tone = 'dark',
  onClick,
}: BrandMarkProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-ink';
  return (
    <Link
      aria-label="VoltGrid — на головну"
      to="/#hero"
      onClick={onClick}
      className={`no-underline inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4 transition-opacity duration-150 hover:opacity-85 ${className}`}
    >
      <img
        src="/assets/brand/logo.png"
        alt=""
        width={36}
        height={36}
        className="block size-9 shrink-0 object-contain"
      />
      <span
        className={`font-display font-bold text-lg sm:text-xl tracking-tight leading-none ${textColor}`}
      >
        VoltGrid
      </span>
    </Link>
  );
}

export function ArrowRightIcon({
  className = 'size-4',
}: {
  className?: string;
}) {
  return (
    <ArrowRight
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
      strokeWidth={2}
    />
  );
}
