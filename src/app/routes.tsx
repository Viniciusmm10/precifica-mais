export type AppPage = 'dashboard' | 'pricing' | 'products' | 'marketplaces';

export interface RouteItem {
  id: AppPage;
  label: string;
  description: string;
}

export const routes: RouteItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'Indicadores principais',
  },
  {
    id: 'pricing',
    label: 'Precificador',
    description: 'Calculo rapido',
  },
  {
    id: 'products',
    label: 'Produtos',
    description: 'Produtos precificados',
  },
  {
    id: 'marketplaces',
    label: 'Marketplaces',
    description: 'Taxas e regras',
  },
];
