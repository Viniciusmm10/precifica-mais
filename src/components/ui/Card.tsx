import type { PropsWithChildren } from 'react';

interface CardProps {
  className?: string;
}

export function Card({ children, className = '' }: PropsWithChildren<CardProps>) {
  return (
    <section className={`rounded-2xl border border-slate-800 bg-slate-950/95 shadow-lg shadow-cyan-950/10 backdrop-blur ${className}`}>
      {children}
    </section>
  );
}
