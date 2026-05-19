import type { PropsWithChildren } from 'react';

interface BadgeProps {
  className?: string;
}

export function Badge({ children, className = '' }: PropsWithChildren<BadgeProps>) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}
