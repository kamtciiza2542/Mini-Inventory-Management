import { useDeferredValue, useState } from 'react';
import AddProductForm from '../components/AddProductForm';
import ProductList from '../components/ProductList';
import type { Product } from '../types';

type ProductDraft = Omit<Product, 'id'>;

interface Props {
  products: Product[];
  onAdd: (product: ProductDraft) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onDelete: (id: number) => void;
  isDarkMode: boolean;
}

const Products = ({ products, onAdd, onUpdateQuantity, onDelete, isDarkMode }: Props) => {
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);

  const normalizedSearchTerm = deferredSearchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(normalizedSearchTerm),
  );

  const outOfStockCount = products.filter((product) => product.quantity === 0).length;

  return (
    <section className="space-y-6">
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <article className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
          <h2 className={isDarkMode ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-slate-900'}>ฟอร์มเพิ่มสินค้า</h2>
          <p className={isDarkMode ? 'mt-2 text-sm text-slate-300' : 'mt-2 text-sm text-slate-600'}>
            กรอกชื่อสินค้า ราคา และจำนวนเริ่มต้นเพื่อเพิ่มเข้าสู่ระบบทันที
          </p>

          <div className="mt-6">
            <AddProductForm onSubmit={onAdd} isDarkMode={isDarkMode} />
          </div>
        </article>

        <article className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className={isDarkMode ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-slate-900'}>ค้นหาสินค้า</h2>
              <p className={isDarkMode ? 'mt-2 text-sm text-slate-300' : 'mt-2 text-sm text-slate-600'}>
                พิมพ์ชื่อสินค้าเพื่อกรองรายการแบบ Real-time
              </p>
            </div>

            <div className="w-full lg:max-w-sm">
              <label htmlFor="search" className={isDarkMode ? 'mb-2 block text-sm font-semibold text-slate-200' : 'mb-2 block text-sm font-semibold text-slate-700'}>
                ค้นหาสินค้า
              </label>
              <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="พิมพ์ชื่อสินค้า..."
                className={[
                  'w-full rounded-md px-4 py-2 outline-none focus:border-blue-400',
                  isDarkMode
                    ? 'border border-slate-600 bg-slate-800 text-white'
                    : 'border border-gray-300 bg-white text-slate-900',
                ].join(' ')}
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <span className={isDarkMode ? 'rounded-full bg-slate-800 px-3 py-1.5 font-semibold text-slate-200' : 'rounded-full bg-slate-100 px-3 py-1.5 font-semibold text-slate-700'}>
              สินค้าทั้งหมด {products.length} รายการ
            </span>
            <span className="rounded-full bg-blue-100 px-3 py-1.5 font-semibold text-blue-700">
              ผลการค้นหา {filteredProducts.length} รายการ
            </span>
            <span className="rounded-full bg-red-100 px-3 py-1.5 font-semibold text-red-700">
              ของหมด {outOfStockCount} รายการ
            </span>
          </div>
        </article>
      </div>

      <article className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className={isDarkMode ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-slate-900'}>รายการสินค้า</h3>
            <p className={isDarkMode ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>
              ใช้ปุ่มเพิ่มหรือลดเพื่ออัปเดตสต๊อกทีละ 1 และกดลบเพื่อนำรายการออกจากระบบ
            </p>
          </div>
        </div>

        <ProductList
          products={filteredProducts}
          onIncrease={(id) => onUpdateQuantity(id, 1)}
          onDecrease={(id) => onUpdateQuantity(id, -1)}
          onDelete={onDelete}
          isDarkMode={isDarkMode}
          emptyMessage={
            normalizedSearchTerm
              ? 'ไม่พบสินค้าที่ตรงกับคำค้นหา ลองพิมพ์ชื่อสินค้าใหม่อีกครั้ง'
              : 'ยังไม่มีสินค้าในระบบ เริ่มต้นด้วยการเพิ่มรายการแรกด้านบน'
          }
        />
      </article>
    </section>
  );
};

export default Products;