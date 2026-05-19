import type { MarketplaceType } from '../pricing/pricing.types';

const marketplaceLabels: Record<MarketplaceType, string> = {
  mercado_livre: 'Mercado Livre',
  shopee: 'Shopee',
  amazon: 'Amazon',
  magalu: 'Magalu',
  other: 'Outro',
};

export function getMarketplaceLabel(marketplace: MarketplaceType): string {
  return marketplaceLabels[marketplace];
}
