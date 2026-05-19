import type { AppPage } from '../../app/routes';
import { routes } from '../../app/routes';

interface SidebarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-950 lg:block">
      <div className="border-b border-slate-800 px-5 py-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300/80">
          SaaS Marketplace
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-100">Precificador</h1>
      </div>
      <nav className="space-y-2 p-3">
        {routes.map((route) => {
          const active = route.id === activePage;

          return (
            <button
              key={route.id}
              type="button"
              onClick={() => onNavigate(route.id)}
              className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                active
                  ? 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/20'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
              }`}
            >
              <span className="block text-sm font-semibold">{route.label}</span>
              <span className="mt-0.5 block text-xs text-slate-500">
                {route.description}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
