import type { MarginStatus } from '../../domain/pricing/pricing.types';
import { Badge } from '../ui/Badge';

interface MarginBadgeProps {
  status: MarginStatus;
}

const statusConfig: Record<MarginStatus, { label: string; className: string }> = {
  healthy: {
    label: 'Boa',
    className: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  },
  attention: {
    label: 'Atencao',
    className: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  },
  low: {
    label: 'Baixa',
    className: 'border-orange-400/30 bg-orange-500/10 text-orange-300',
  },
  negative: {
    label: 'Negativa',
    className: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  },
};

export function MarginBadge({ status }: MarginBadgeProps) {
  const config = statusConfig[status];

  return <Badge className={config.className}>{config.label}</Badge>;
}
