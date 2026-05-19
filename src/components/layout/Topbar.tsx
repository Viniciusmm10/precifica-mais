import type { AppPage } from '../../app/routes';
import { routes } from '../../app/routes';

interface TopbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export function Topbar({ activePage, onNavigate }: TopbarProps) {
  const activeRoute = routes.find((route) => route.id === activePage);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-300/80">
            Precificador Marketplace
          </p>
          <p className="text-sm font-semibold text-slate-100">
            {activeRoute?.label ?? 'Precificador'}
          </p>
        </div>
      </div>
    </header>
  );
}
