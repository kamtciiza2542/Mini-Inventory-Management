import type { Product } from '../types';

interface Props {
  products: Product[];
  isDarkMode: boolean;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(amount);

const Dashboard = ({ products, isDarkMode }: Props) => {
  const totalProducts = products.length;
  const totalUnits = products.reduce((sum, product) => sum + product.quantity, 0);
  const totalStockValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  const outOfStockCount = products.filter((product) => product.quantity === 0).length;
  const lowStockCount = products.filter(
    (product) => product.quantity > 0 && product.quantity <= 5,
  ).length;

  const cards = [
    {
      label: 'จำนวนรายการสินค้าทั้งหมด',
      value: totalProducts.toLocaleString('th-TH'),
      tone: 'bg-white border border-gray-200',
    },
    {
      label: 'มูลค่ารวมของสต๊อก',
      value: formatCurrency(totalStockValue),
      tone: 'bg-white border border-gray-200',
    },
    {
      label: 'สินค้าที่ของหมด',
      value: outOfStockCount.toLocaleString('th-TH'),
      tone: 'bg-white border border-gray-200',
    },
    {
      label: 'จำนวนหน่วยสินค้าทั้งหมด',
      value: totalUnits.toLocaleString('th-TH'),
      tone: 'bg-white border border-gray-200',
    },
  ];

  return (
    <section className="space-y-6">
      <div className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className={isDarkMode ? 'text-2xl font-bold text-white' : 'text-2xl font-bold text-slate-900'}>
              Dashboard
            </h2>
            <p className={isDarkMode ? 'mt-2 max-w-2xl text-sm text-slate-300' : 'mt-2 max-w-2xl text-sm text-slate-600'}>
              หน้านี้สรุปข้อมูลภาพรวมของสินค้าในระบบ
            </p>
          </div>

          <div className={isDarkMode ? 'rounded-lg bg-yellow-500/15 px-4 py-3 text-yellow-300' : 'rounded-lg bg-yellow-50 px-4 py-3 text-amber-800'}>
            <p className="text-sm font-medium">สินค้าสต๊อกต่ำ</p>
            <p className="mt-1 text-2xl font-bold">{lowStockCount}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.label}
            className={[
              'rounded-lg px-5 py-5 shadow-sm',
              isDarkMode ? 'border border-slate-700 bg-slate-900' : card.tone,
            ].join(' ')}
          >
            <p className={isDarkMode ? 'text-sm font-medium text-slate-300' : 'text-sm font-medium'}>{card.label}</p>
            <p
              className={[
                'mt-3 text-3xl font-bold',
                card.label === 'สินค้าที่ของหมด'
                  ? 'text-red-600'
                  : isDarkMode
                    ? 'text-white'
                    : 'text-slate-900',
              ].join(' ')}
            >
              {card.value}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
          <h3 className={isDarkMode ? 'text-xl font-bold text-white' : 'text-xl font-bold text-slate-900'}>ข้อมูลเพิ่มเติม</h3>
          <div className="mt-4 space-y-4">
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm font-semibold text-rose-700">สินค้าหมดสต๊อก</p>
              <p className="mt-1 text-sm text-rose-900">
                ขณะนี้มีสินค้าหมดจำนวน {outOfStockCount} รายการ ควรเติมสต๊อกหรือซ่อนจากการขาย
              </p>
            </div>
            <div className="rounded-lg bg-yellow-50 p-4">
              <p className="text-sm font-semibold text-amber-700">สินค้าสต๊อกต่ำ</p>
              <p className="mt-1 text-sm text-amber-900">
                มีสินค้าเหลือน้อยกว่า 6 ชิ้นอยู่ {lowStockCount} รายการ เหมาะสำหรับตั้งแผนเติมสินค้า
              </p>
            </div>
          </div>
        </section>

        <section className={isDarkMode ? 'rounded-xl bg-slate-900 p-6 shadow-md' : 'rounded-xl bg-white p-6 shadow-md'}>
          <h3 className={isDarkMode ? 'text-xl font-bold text-white' : 'text-xl font-bold text-slate-900'}>คำอธิบายตัวชี้วัด</h3>
          <ul className={isDarkMode ? 'mt-4 space-y-4 text-sm leading-6 text-slate-300' : 'mt-4 space-y-4 text-sm leading-6 text-slate-600'}>
            <li>
              จำนวนรายการสินค้า: นับจำนวนชนิดสินค้าที่มีอยู่ในระบบด้วยการอ่าน `products.length`
            </li>
            <li>
              มูลค่ารวมของสต๊อก: คำนวณด้วย `reduce()` จาก `price * quantity` ของทุกรายการ
            </li>
            <li>
              สินค้าหมด: ใช้ `filter()` เพื่อนับเฉพาะรายการที่ `quantity === 0`
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
};

export default Dashboard;