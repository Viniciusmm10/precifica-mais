import type { MarketplaceFeeConfig, MarketplaceType } from '../../domain/pricing/pricing.types';
import { Select } from '../ui/Select';

interface SelectMarketplaceProps {
  label?: string;
  value: MarketplaceType;
  marketplaces: MarketplaceFeeConfig[];
  onChange: (marketplace: MarketplaceType) => void;
}

export function SelectMarketplace({
  label = 'Marketplace',
  value,
  marketplaces,
  onChange,
}: SelectMarketplaceProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}</span>
      <Select
        value={value}
        onChange={(event) => onChange(event.target.value as MarketplaceType)}
      >
        {marketplaces.map((marketplace) => (
          <option key={marketplace.id} value={marketplace.marketplace}>
            {marketplace.name}
          </option>
        ))}
        <option value="other">Outro</option>
      </Select>
    </label>
  );
}
