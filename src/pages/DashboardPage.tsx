import type { PricedProduct } from '../domain/pricing/pricing.types';
import { DashboardSummary } from '../components/dashboard/DashboardSummary';
import { MarketplaceDistribution } from '../components/dashboard/MarketplaceDistribution';
import { PageHeader } from '../components/layout/PageHeader';
import { ProductTable } from '../components/products/ProductTable';
import { Card } from '../components/ui/Card';
import { formatCurrency } from '../lib/currency';
import { formatPercentage } from '../lib/percentage';

interface DashboardPageProps {
  products: PricedProduct[];
  dashboard: {
    totalProducts: number;
    averageMarginPercent: number;
    totalMarginValue: number;
    negativeProducts: number;
  };
  onDeleteProduct: (productId: string) => void;
}

export function DashboardPage({
  products,
  dashboard,
  onDeleteProduct,
}: DashboardPageProps) {
  const topProducts = [...products]
    .sort(
      (a, b) =>
        b.result.contributionMarginValue - a.result.contributionMarginValue,
    )
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Resumo rapido das margens e produtos precificados."
      />
      <DashboardSummary dashboard={dashboard} products={products} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-100">
              Ultimos produtos
            </h3>
          </div>
          <ProductTable products={products.slice(0, 5)} onDelete={onDeleteProduct} />
        </div>

        <div className="space-y-6">
          <MarketplaceDistribution products={products} />
          <Card className="p-5">
            <h3 className="text-base font-semibold text-slate-100">
              Melhores margens
            </h3>
            <div className="mt-4 space-y-3">
              {topProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 last:border-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-100">
                      {product.productName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {formatPercentage(product.result.contributionMarginPercent)}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-emerald-300">
                    {formatCurrency(product.result.contributionMarginValue)}
                  </p>
                </div>
              ))}
              {topProducts.length === 0 ? (
                <p className="text-sm text-slate-400">Nenhum produto salvo.</p>
              ) : null}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
