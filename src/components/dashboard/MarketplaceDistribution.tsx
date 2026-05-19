import type { PricedProduct } from '../../domain/pricing/pricing.types';
import { getMarketplaceLabel } from '../../domain/marketplace/marketplace.labels';
import { Card } from '../ui/Card';

interface MarketplaceDistributionProps {
  products: PricedProduct[];
}

export function MarketplaceDistribution({ products }: MarketplaceDistributionProps) {
  const total = products.length || 1;
  const rows = Object.entries(
    products.reduce<Record<string, number>>((acc, product) => {
      acc[product.marketplace] = (acc[product.marketplace] ?? 0) + 1;
      return acc;
    }, {}),
  );

  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold text-slate-100">Distribuicao por marketplace</h3>
      <div className="mt-4 space-y-4">
        {rows.map(([marketplace, count]) => (
          <div key={marketplace}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-200">
                {getMarketplaceLabel(marketplace as PricedProduct['marketplace'])}
              </span>
              <span className="text-slate-400">{count}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-cyan-500"
                style={{ width: `${(count / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
        {rows.length === 0 ? (
          <p className="text-sm text-slate-400">Nenhum produto salvo ainda.</p>
        ) : null}
      </div>
    </Card>
  );
}
