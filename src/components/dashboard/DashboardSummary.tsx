import type { PricedProduct } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';
import { formatPercentage } from '../../lib/percentage';
import { MetricCard } from './MetricCard';

interface DashboardSummaryProps {
  dashboard: {
    totalProducts: number;
    averageMarginPercent: number;
    totalMarginValue: number;
    negativeProducts: number;
  };
  products: PricedProduct[];
}

export function DashboardSummary({ dashboard, products }: DashboardSummaryProps) {
  const lowProducts = products.filter((product) => product.result.status === 'low').length;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Produtos salvos" value={String(dashboard.totalProducts)} />
      <MetricCard
        label="Margem media"
        value={formatPercentage(dashboard.averageMarginPercent)}
        tone={dashboard.averageMarginPercent >= 20 ? 'positive' : 'warning'}
      />
      <MetricCard
        label="Margem total"
        value={formatCurrency(dashboard.totalMarginValue)}
        tone={dashboard.totalMarginValue >= 0 ? 'positive' : 'negative'}
      />
      <MetricCard
        label="Margem negativa"
        value={String(dashboard.negativeProducts)}
        tone={dashboard.negativeProducts > 0 ? 'negative' : 'positive'}
      />
      <MetricCard label="Margem baixa" value={String(lowProducts)} tone="warning" />
    </div>
  );
}
