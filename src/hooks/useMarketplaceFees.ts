import { useState } from 'react';
import { mockMarketplaceFees } from '../data/mockMarketplaceFees';
import type { MarketplaceFeeConfig } from '../domain/pricing/pricing.types';

export function useMarketplaceFees() {
  const [marketplaceFees] = useState<MarketplaceFeeConfig[]>(mockMarketplaceFees);

  return { marketplaceFees };
}
