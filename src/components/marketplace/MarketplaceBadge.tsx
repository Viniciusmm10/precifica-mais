import type { MarketplaceType } from '../../domain/pricing/pricing.types';
import { getMarketplaceLabel } from '../../domain/marketplace/marketplace.labels';
import { Badge } from '../ui/Badge';

export function MarketplaceBadge({ marketplace }: { marketplace: MarketplaceType }) {
  return (
    <Badge className="border-blue-400/20 bg-blue-500/10 text-blue-300">
      {getMarketplaceLabel(marketplace)}
    </Badge>
  );
}
