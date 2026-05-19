import type { MarketplaceFeeConfig } from '../domain/pricing/pricing.types';
import { PageHeader } from '../components/layout/PageHeader';
import { MarketplaceSettingsForm } from '../components/marketplace/MarketplaceSettingsForm';
import { MarketplaceSettingsTable } from '../components/marketplace/MarketplaceSettingsTable';

interface MarketplaceSettingsPageProps {
  marketplaces: MarketplaceFeeConfig[];
}

export function MarketplaceSettingsPage({
  marketplaces,
}: MarketplaceSettingsPageProps) {
  return (
    <>
      <PageHeader
        title="Configuracoes de marketplace"
        description="Taxas padrao usadas como ponto de partida no precificador."
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <MarketplaceSettingsTable marketplaces={marketplaces} />
        <MarketplaceSettingsForm />
      </div>
    </>
  );
}
