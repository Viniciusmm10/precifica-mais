import type { ProductPricingResult } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';

interface CostBreakdownProps {
  result: ProductPricingResult;
}

export function CostBreakdown({ result }: CostBreakdownProps) {
  const items = [
    ['Custo do produto', result.productCost],
    ['Comissao marketplace', result.marketplaceCommissionValue],
    ['Taxa fixa', result.fixedMarketplaceFee],
    ['Imposto', result.taxValue],
    ['Taxa financeira', result.financialFeeValue],
    ['Frete', result.shippingCost],
    ['Embalagem', result.packagingCost],
    ['Outros custos', result.otherCosts],
  ] as const;

  return (
    <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-3 text-sm">
          <span className="text-slate-400">{label}</span>
          <span className="font-medium text-slate-100">{formatCurrency(value)}</span>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-sm">
        <span className="font-semibold text-slate-200">Custo total</span>
        <span className="font-semibold text-slate-100">
          {formatCurrency(result.totalVariableCost)}
        </span>
      </div>
    </div>
  );
}
