import type { MarketplaceFeeConfig } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';
import { formatPercentage } from '../../lib/percentage';
import { Card } from '../ui/Card';

interface MarketplaceSettingsTableProps {
  marketplaces: MarketplaceFeeConfig[];
}

export function MarketplaceSettingsTable({ marketplaces }: MarketplaceSettingsTableProps) {
  return (
    <Card className="space-y-4">
      <div className="space-y-4 lg:hidden">
        {marketplaces.map((marketplace) => (
          <div
            key={marketplace.id}
            className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-100">
                {marketplace.name}
              </p>
              <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Marketplace
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
              <div>
                <p className="text-xs text-slate-500">Comissao</p>
                <p className="mt-1 font-semibold text-slate-100">
                  {formatPercentage(marketplace.commissionPercent)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Taxa fixa</p>
                <p className="mt-1 font-semibold text-slate-100">
                  {formatCurrency(marketplace.fixedFee)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Imposto</p>
                <p className="mt-1 font-semibold text-slate-100">
                  {formatPercentage(marketplace.taxPercent)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Taxa financeira</p>
                <p className="mt-1 font-semibold text-slate-100">
                  {formatPercentage(marketplace.financialFeePercent ?? 0)}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-500">Frete medio</p>
                <p className="mt-1 font-semibold text-slate-100">
                  {formatCurrency(marketplace.defaultShippingCost ?? 0)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-950 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Marketplace</th>
              <th className="px-4 py-3">Comissao</th>
              <th className="px-4 py-3">Taxa fixa</th>
              <th className="px-4 py-3">Imposto</th>
              <th className="px-4 py-3">Taxa financeira</th>
              <th className="px-4 py-3">Frete medio</th>
            </tr>
          </thead>
          <tbody>
            {marketplaces.map((marketplace) => (
              <tr key={marketplace.id} className="border-b border-slate-800 last:border-0">
                <td className="px-4 py-3 font-medium text-slate-100">
                  {marketplace.name}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {formatPercentage(marketplace.commissionPercent)}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {formatCurrency(marketplace.fixedFee)}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {formatPercentage(marketplace.taxPercent)}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {formatPercentage(marketplace.financialFeePercent ?? 0)}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {formatCurrency(marketplace.defaultShippingCost ?? 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
