const percentFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatPercentage(value: number): string {
  return `${percentFormatter.format(Number.isFinite(value) ? value : 0)}%`;
}
