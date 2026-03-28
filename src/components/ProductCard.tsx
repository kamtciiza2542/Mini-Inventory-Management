import type { Product } from '../types';

interface Props {
  product: Product;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onDelete: (id: number) => void;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(amount);

const ProductCard = ({ product, onIncrease, onDecrease, onDelete }: Props) => {
  const isOutOfStock = product.quantity === 0;

  return (
    <article
      className={[
        'rounded-lg border p-4',
        isOutOfStock
          ? 'border-red-200 bg-red-50'
          : 'border-slate-200 bg-white',
      ].join(' ')}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Product #{product.id}
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">{product.name}</h3>
          <p className="mt-1 text-sm text-slate-500">ราคา {formatCurrency(product.price)} ต่อชิ้น</p>
          <p className="mt-1 text-sm text-slate-600">จำนวนคงเหลือ: {product.quantity}</p>
          <p className="mt-1 text-sm text-slate-600">
            มูลค่ารวม: {formatCurrency(product.price * product.quantity)}
          </p>
          <p className={`mt-2 text-sm font-semibold ${isOutOfStock ? 'text-red-600' : 'text-green-600'}`}>
            {isOutOfStock ? 'สินค้าหมด' : 'พร้อมขาย'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onIncrease(product.id)}
            className="rounded-md bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
          >
            [+]
          </button>
          <button
            type="button"
            onClick={() => onDecrease(product.id)}
            disabled={isOutOfStock}
            className="rounded-md bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            [-]
          </button>
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            className="rounded-md bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200"
          >
            ลบ
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;