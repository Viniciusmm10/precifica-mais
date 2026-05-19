import { Card } from '../ui/Card';

interface MetricCardProps {
  label: string;
  value: string;
  tone?: 'default' | 'positive' | 'warning' | 'negative';
}

const toneClasses = {
  default: 'text-slate-100',
  positive: 'text-emerald-300',
  warning: 'text-amber-300',
  negative: 'text-rose-300',
};

export function MetricCard({ label, value, tone = 'default' }: MetricCardProps) {
  return (
    <Card className="p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className={`mt-3 text-3xl font-semibold ${toneClasses[tone]}`}>{value}</p>
    </Card>
  );
}
