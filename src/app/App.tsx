import { useState } from 'react';
import type { AppPage } from './routes';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { MarketplaceSettingsPage } from '../pages/MarketplaceSettingsPage';
import { PricingPage } from '../pages/PricingPage';
import { ProductsPage } from '../pages/ProductsPage';
import { useMarketplaceFees } from '../hooks/useMarketplaceFees';
import { useProducts } from '../hooks/useProducts';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('dashboard');
  const { marketplaceFees } = useMarketplaceFees();
  const { products, dashboard, addProduct, removeProduct } = useProducts();

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'dashboard' ? (
        <DashboardPage
          products={products}
          dashboard={dashboard}
          onDeleteProduct={removeProduct}
        />
      ) : null}
      {activePage === 'pricing' ? (
        <PricingPage marketplaces={marketplaceFees} onSaveProduct={addProduct} />
      ) : null}
      {activePage === 'products' ? (
        <ProductsPage products={products} onDeleteProduct={removeProduct} />
      ) : null}
      {activePage === 'marketplaces' ? (
        <MarketplaceSettingsPage marketplaces={marketplaceFees} />
      ) : null}
    </AppLayout>
  );
}
