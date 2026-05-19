import type { PricedProduct } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';
import { formatDateTime } from '../../lib/dates';
import { formatPercentage } from '../../lib/percentage';
import { MarketplaceBadge } from '../marketplace/MarketplaceBadge';
import { MarginBadge } from '../pricing/MarginBadge';
import { Button } from '../ui/Button';

interface ProductTableRowProps {
  product: PricedProduct;
  onDelete: (productId: string) => void;
}

export function ProductTableRow({ product, onDelete }: ProductTableRowProps) {
  const effectiveSalePrice =
    product.result.effectiveSalePrice ?? product.result.grossRevenue ?? product.input.salePrice;
  const isSuggested = product.result.pricingMode === 'desired_margin';

  return (
    <tr className="border-b border-slate-800 last:border-0">
      <td className="px-4 py-3">
        <p className="font-medium text-slate-100">{product.productName}</p>
        <p className="text-xs text-slate-500">{formatDateTime(product.updatedAt)}</p>
      </td>
      <td className="px-4 py-3 text-slate-400">{product.sku || '-'}</td>
      <td className="px-4 py-3">
        <MarketplaceBadge marketplace={product.marketplace} />
      </td>
      <td className="px-4 py-3 font-medium text-slate-100">
        <div className="flex flex-col gap-1">
          <span>{formatCurrency(effectiveSalePrice)}</span>
          {isSuggested ? (
            <span className="text-xs text-violet-200">
              <span className="mr-1 rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 font-semibold uppercase tracking-wide">
                Sugerido
              </span>
              Calculado pela margem desejada
            </span>
          ) : (
            <span className="text-xs text-cyan-200">
              <span className="mr-1 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2 py-0.5 font-semibold uppercase tracking-wide">
                Manual
              </span>
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3 text-slate-400">
        {formatCurrency(product.result.totalVariableCost)}
      </td>
      <td className="px-4 py-3 font-semibold text-slate-100">
        {formatCurrency(product.result.contributionMarginValue)}
      </td>
      <td className="px-4 py-3 font-semibold text-slate-100">
        {formatPercentage(product.result.contributionMarginPercent)}
      </td>
      <td className="px-4 py-3">
        <MarginBadge status={product.result.status} />
      </td>
      <td className="px-4 py-3 text-right">
        <Button type="button" variant="danger" onClick={() => onDelete(product.id)}>
          Excluir
        </Button>
      </td>
    </tr>
  );
}
