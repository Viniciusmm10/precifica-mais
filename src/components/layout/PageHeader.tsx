import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 className="text-xl font-semibold text-slate-100 sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm text-slate-400 sm:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
