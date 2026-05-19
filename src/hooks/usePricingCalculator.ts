import { useMemo } from 'react';
import { calculatePricing } from '../domain/pricing/pricing.service';
import type { ProductPricingInput } from '../domain/pricing/pricing.types';

export function usePricingCalculator(input: ProductPricingInput) {
  return useMemo(() => calculatePricing(input), [input]);
}
