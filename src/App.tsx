import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

const THEME_STORAGE_KEY = 'inventory-theme';

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(amount);

const navLinkClass = (isDarkMode: boolean) => ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-md px-4 py-2 text-sm font-bold transition',
    isActive
      ? 'bg-blue-600 text-white'
      : isDarkMode
        ? 'text-slate-200 hover:bg-slate-700 hover:text-white'
        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700',
  ].join(' ');

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const totalStockValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  const outOfStockCount = products.filter((product) => product.quantity === 0).length;

  return (
    <BrowserRouter>
      <div className={isDarkMode ? 'min-h-screen bg-slate-950 py-10' : 'min-h-screen bg-gray-50 py-10'}>
        <div className="mx-auto w-full max-w-5xl px-4">
          <div className="mb-4 flex justify-end">
            <div className="flex items-center gap-2">
              <span className={isDarkMode ? 'text-sm font-semibold text-slate-200' : 'text-sm font-semibold text-slate-700'}>
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isDarkMode}
                aria-label="Toggle dark mode"
                onClick={() => setIsDarkMode((currentMode) => !currentMode)}
                className={[
                  'relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200',
                  isDarkMode
                    ? 'border-slate-600 bg-slate-700'
                    : 'border-green-400 bg-green-400',
                ].join(' ')}
              >
                <span
                  className={[
                    'inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200',
                    isDarkMode ? 'translate-x-5' : 'translate-x-1',
                  ].join(' ')}
                />
              </button>
            </div>
          </div>

          <header
            className={[
              'mb-6 rounded-xl p-6 shadow-md',
              isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900',
            ].join(' ')}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className={isDarkMode ? 'text-3xl font-bold text-white' : 'text-3xl font-bold text-slate-900'}>
                  ระบบจัดการสต๊อกสินค้า
                </h1>
                <p className={isDarkMode ? 'mt-2 text-sm text-slate-300' : 'mt-2 text-sm text-slate-600'}>
                  แอปสำหรับดูภาพรวมสินค้า เพิ่มสินค้าใหม่ ค้นหา และปรับจำนวนคงเหลือในระบบ
                </p>
              </div>

              <div className="flex items-center gap-3 sm:self-start">
                <nav
                  className={[
                    'rounded-lg p-2 shadow',
                    isDarkMode ? 'bg-slate-800' : 'bg-white',
                  ].join(' ')}
                >
                  <NavLink to="/" end className={navLinkClass(isDarkMode)}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/products" className={navLinkClass(isDarkMode)}>
                    Products
                  </NavLink>
                </nav>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className={isDarkMode ? 'rounded-lg border border-slate-700 bg-slate-800 p-4' : 'rounded-lg border border-gray-200 bg-blue-50 p-4'}>
                <p className={isDarkMode ? 'text-sm font-medium text-slate-300' : 'text-sm font-medium text-slate-500'}>จำนวนสินค้าในระบบ</p>
                <p className={isDarkMode ? 'mt-2 text-3xl font-bold text-white' : 'mt-2 text-3xl font-bold text-slate-900'}>{products.length}</p>
              </div>
              <div className={isDarkMode ? 'rounded-lg border border-slate-700 bg-slate-800 p-4' : 'rounded-lg border border-gray-200 bg-green-50 p-4'}>
                <p className={isDarkMode ? 'text-sm font-medium text-slate-300' : 'text-sm font-medium text-slate-500'}>มูลค่ารวมของสต๊อก</p>
                <p className={isDarkMode ? 'mt-2 text-3xl font-bold text-white' : 'mt-2 text-3xl font-bold text-slate-900'}>{formatCurrency(totalStockValue)}</p>
              </div>
              <div className={isDarkMode ? 'rounded-lg border border-slate-700 bg-slate-800 p-4' : 'rounded-lg border border-gray-200 bg-red-50 p-4'}>
                <p className={isDarkMode ? 'text-sm font-medium text-slate-300' : 'text-sm font-medium text-slate-500'}>รายการที่หมดสต๊อก</p>
                <p className="mt-2 text-3xl font-bold text-red-600">{outOfStockCount}</p>
              </div>
            </div>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<Dashboard products={products} isDarkMode={isDarkMode} />} />
              <Route
                path="/products"
                element={
                  <Products
                    products={products}
                    onAdd={addProduct}
                    onUpdateQuantity={updateQuantity}
                    onDelete={deleteProduct}
                    isDarkMode={isDarkMode}
                  />
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;