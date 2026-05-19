import type { ProductPricingResult } from '../../domain/pricing/pricing.types';
import { formatCurrency } from '../../lib/currency';
import { formatPercentage } from '../../lib/percentage';
import { Card } from '../ui/Card';
import { CostBreakdown } from './CostBreakdown';
import { MarginBadge } from './MarginBadge';

interface PricingResultPanelProps {
  result: ProductPricingResult;
}

export function PricingResultPanel({ result }: PricingResultPanelProps) {
  const isSuggested = result.pricingMode === 'desired_margin' && result.effectiveSalePrice > 0;
  const sourceMessage =
    result.effectiveSalePrice <= 0
      ? 'Informe o preco que vai vender ou a margem desejada para calcular.'
      : isSuggested
        ? 'Preco sugerido calculado com base na margem desejada.'
        : 'Calculo feito com base no preco informado.';

  return (
    <Card className="p-6 xl:sticky xl:top-24">
      {result.warnings?.length ? (
        <div className="mb-4 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100">
          {result.warnings.map((warning) => (
            <p key={warning}>{warning}</p>
          ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
            Margem de contribuicao
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-100 drop-shadow-[0_1px_20px_rgba(56,189,248,0.15)]">
            {formatCurrency(result.contributionMarginValue)}
          </p>
          <p className="mt-1 text-2xl font-semibold text-cyan-300">
            {formatPercentage(result.contributionMarginPercent)}
          </p>
        </div>
        <MarginBadge status={result.status} />
      </div>

      <div className="mt-6 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-5 shadow-lg shadow-cyan-950/10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Preço Final do Produto</p>
              {isSuggested ? (
                <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200">
                  Sugerido
                </span>
              ) : (
                <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-200">
                  Manual
                </span>
              )}
            </div>
            <p className="text-2xl font-semibold text-slate-100">
              {result.effectiveSalePrice > 0
                ? formatCurrency(result.effectiveSalePrice)
                : '—'}
            </p>
            <p className="text-sm text-slate-400">{sourceMessage}</p>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Lucro estimado</p>
              <p className="mt-2 text-lg font-semibold text-slate-100">
                {formatCurrency(result.estimatedProfit)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Preço sugerido</p>
              <p className="mt-2 text-lg font-semibold text-violet-300">
                {result.suggestedPrice
                  ? formatCurrency(result.suggestedPrice)
                  : 'Informe a margem desejada para sugerir'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <CostBreakdown result={result} />
      </div>
    </Card>
  );
}
