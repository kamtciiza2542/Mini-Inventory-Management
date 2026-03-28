import type { Product } from '../types';

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(amount);

interface Props {
  products: Product[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onDelete: (id: number) => void;
  isDarkMode: boolean;
  emptyMessage: string;
}

const ProductList = ({ products, onIncrease, onDecrease, onDelete, isDarkMode, emptyMessage }: Props) => {
  if (products.length === 0) {
    return (
      <div className={isDarkMode ? 'rounded-lg border border-dashed border-slate-600 bg-slate-800 px-6 py-14 text-center text-slate-300' : 'rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center text-slate-500'}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={isDarkMode ? 'overflow-x-auto rounded-lg border border-slate-700' : 'overflow-x-auto rounded-lg border border-gray-200'}>
      <table className={isDarkMode ? 'min-w-full border-collapse bg-slate-900 text-sm text-slate-100' : 'min-w-full border-collapse bg-white text-sm'}>
        <thead className={isDarkMode ? 'bg-slate-800 text-left text-slate-200' : 'bg-gray-100 text-left text-slate-700'}>
          <tr>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>รหัส</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>ชื่อสินค้า</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>ราคา</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>จำนวน</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>มูลค่ารวม</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>สถานะ</th>
            <th className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isOutOfStock = product.quantity === 0;

            return (
              <tr
                key={product.id}
                className={
                  isOutOfStock
                    ? isDarkMode
                      ? 'bg-red-950/40'
                      : 'bg-red-50'
                    : isDarkMode
                      ? 'bg-slate-900'
                      : 'bg-white'
                }
              >
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>{product.id}</td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3 font-medium text-white' : 'border-b border-gray-200 px-4 py-3 font-medium text-slate-900'}>
                  {product.name}
                </td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>
                  {formatCurrency(product.price)}
                </td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>{product.quantity}</td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>
                  {formatCurrency(product.price * product.quantity)}
                </td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>
                  <span className={isOutOfStock ? 'font-semibold text-red-600' : 'font-semibold text-green-600'}>
                    {isOutOfStock ? 'สินค้าหมด' : 'พร้อมขาย'}
                  </span>
                </td>
                <td className={isDarkMode ? 'border-b border-slate-700 px-4 py-3' : 'border-b border-gray-200 px-4 py-3'}>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onIncrease(product.id)}
                      className="rounded-md bg-green-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-600"
                    >
                      [+]
                    </button>
                    <button
                      type="button"
                      onClick={() => onDecrease(product.id)}
                      disabled={isOutOfStock}
                      className="rounded-md bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      [-]
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product.id)}
                      className="rounded-md bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-200"
                    >
                      ลบ
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;