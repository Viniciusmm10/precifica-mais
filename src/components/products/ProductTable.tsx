import type { PricedProduct } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';
import { formatPercentage } from '../../lib/percentage';
import { MarketplaceBadge } from '../marketplace/MarketplaceBadge';
import { MarginBadge } from '../pricing/MarginBadge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { ProductTableRow } from './ProductTableRow';

interface ProductTableProps {
  products: PricedProduct[];
  onDelete: (productId: string) => void;
}

export function ProductTable({ products, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="Nenhum produto precificado"
        description="Use o precificador rapido para salvar o primeiro produto."
      />
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-950 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            <tr>
              <th className="px-4 py-3">Produto</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Marketplace</th>
              <th className="px-4 py-3">Preço Final do Produto</th>
              <th className="px-4 py-3">Custo total</th>
              <th className="px-4 py-3">Margem R$</th>
              <th className="px-4 py-3">Margem %</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductTableRow
                key={product.id}
                product={product}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-3 md:hidden">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-100">
                  {product.productName}
                </h3>
                <p className="text-xs text-slate-500">{product.sku || 'Sem SKU'}</p>
              </div>
              <MarginBadge status={product.result.status} />
            </div>
            <div className="mt-3">
              <MarketplaceBadge marketplace={product.marketplace} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-slate-400">Preço Final do Produto</p>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-slate-100">
                    {formatCurrency(
                      product.result.effectiveSalePrice ??
                        product.result.grossRevenue ??
                        product.input.salePrice,
                    )}
                  </p>
                  {product.result.pricingMode === 'desired_margin' ? (
                    <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200">
                      Sugerido
                    </span>
                  ) : (
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-200">
                      Manual
                    </span>
                  )}
                </div>
                {product.result.pricingMode === 'desired_margin' ? (
                  <p className="mt-1 text-xs text-slate-500">Calculado pela margem desejada</p>
                ) : null}
              </div>
              <div>
                <p className="text-xs text-slate-500">Custo total</p>
                <p className="font-semibold text-slate-100">
                  {formatCurrency(product.result.totalVariableCost)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Margem R$</p>
                <p className="font-semibold text-slate-100">
                  {formatCurrency(product.result.contributionMarginValue)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Margem %</p>
                <p className="font-semibold text-slate-100">
                  {formatPercentage(product.result.contributionMarginPercent)}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <Button type="button" variant="danger" onClick={() => onDelete(product.id)}>
                Excluir
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Card>
  );
}
