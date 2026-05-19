import type { PropsWithChildren } from 'react';
import type { AppPage } from '../../app/routes';
import { routes } from '../../app/routes';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppLayoutProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export function AppLayout({
  activePage,
  onNavigate,
  children,
}: PropsWithChildren<AppLayoutProps>) {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 overflow-x-hidden">
      <div className="flex min-h-screen">
        <Sidebar activePage={activePage} onNavigate={onNavigate} />
        <div className="min-w-0 flex-1 pb-24 lg:pb-0">
          <Topbar activePage={activePage} onNavigate={onNavigate} />
          <main className="px-4 py-4 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/95 px-2 py-2 backdrop-blur lg:hidden">
        {routes.map((route) => (
          <button
            key={route.id}
            type="button"
            onClick={() => onNavigate(route.id)}
            className={`flex-1 rounded-2xl px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition ${
              route.id === activePage
                ? 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/20'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
            }`}
          >
            {route.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
