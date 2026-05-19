import { Input } from '../ui/Input';

interface FormInputMoneyProps {
  label: string;
  value?: number;
  onChange: (value: number | undefined) => void;
  emptyWhenZero?: boolean;
  placeholder?: string;
}

export function FormInputMoney({
  label,
  value,
  onChange,
  emptyWhenZero = false,
  placeholder = '0,00',
}: FormInputMoneyProps) {
  const displayValue = emptyWhenZero && !value ? '' : value ?? '';

  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-400">{label}</span>
      <div className="flex h-10 overflow-hidden rounded-xl border border-slate-700 bg-slate-950/90 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
        <span className="flex items-center border-r border-slate-700 bg-slate-900 px-3 text-sm font-semibold text-cyan-200">
          R$
        </span>
        <Input
          className="h-full rounded-none border-0 bg-transparent px-3 text-slate-100 focus:border-0 focus:ring-0"
          type="number"
          min="0"
          step="0.01"
          value={displayValue}
          placeholder={placeholder}
          onChange={(event) => {
            const nextValue = event.target.value;
            onChange(nextValue === '' ? undefined : Number(nextValue));
          }}
        />
      </div>
    </label>
  );
}
