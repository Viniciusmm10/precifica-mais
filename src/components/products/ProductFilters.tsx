import { Input } from '../ui/Input';

interface ProductFiltersProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function ProductFilters({ query, onQueryChange }: ProductFiltersProps) {
  return (
    <div className="mb-4 w-full max-w-full">
      <Input
        value={query}
        placeholder="Buscar por produto, SKU ou marketplace"
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}
