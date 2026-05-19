import type { PricedProduct } from '../../domain/pricing/pricing.types';
import { Modal } from '../ui/Modal';

interface ProductDetailDrawerProps {
  product?: PricedProduct;
  onClose: () => void;
}

export function ProductDetailDrawer({ product, onClose }: ProductDetailDrawerProps) {
  return (
    <Modal open={Boolean(product)} title="Detalhe do produto" onClose={onClose}>
      {product ? (
        <pre className="max-h-96 overflow-auto rounded-md bg-slate-950 p-4 text-xs text-slate-50">
          {JSON.stringify(product, null, 2)}
        </pre>
      ) : null}
    </Modal>
  );
}
