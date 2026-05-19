import type { MarginStatus } from './pricing.types';

export function getMarginStatus(marginPercent: number): MarginStatus {
  if (marginPercent < 0) return 'negative';
  if (marginPercent < 10) return 'low';
  if (marginPercent < 20) return 'attention';
  return 'healthy';
}
