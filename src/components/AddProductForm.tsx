import { useState } from 'react';
import type { Product } from '../types';

type ProductDraft = Omit<Product, 'id'>;

interface Props {
  onSubmit: (product: ProductDraft) => void;
  isDarkMode: boolean;
}

interface FormState {
  name: string;
  price: string;
  quantity: string;
}

const initialFormState: FormState = {
  name: '',
  price: '',
  quantity: '0',
};

const AddProductForm = ({ onSubmit, isDarkMode }: Props) => {
  const [formState, setFormState] = useState<FormState>(initialFormState);

  const handleChange = (field: keyof FormState, value: string) => {
    setFormState((currentState) => ({
      ...currentState,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formState.name.trim();
    const price = Number(formState.price);
    const quantity = Math.floor(Number(formState.quantity));

    if (!name || Number.isNaN(price) || price < 0 || Number.isNaN(quantity) || quantity < 0) {
      return;
    }

    onSubmit({ name, price, quantity });
    setFormState(initialFormState);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className={isDarkMode ? 'mb-2 block text-sm font-semibold text-slate-200' : 'mb-2 block text-sm font-semibold text-slate-700'}>
          ชื่อสินค้า
        </label>
        <input
          id="name"
          type="text"
          value={formState.name}
          onChange={(event) => handleChange('name', event.target.value)}
          placeholder="เช่น Mechanical Keyboard"
          className={[
            'w-full rounded-md px-4 py-2 outline-none focus:border-blue-400',
            isDarkMode
              ? 'border border-slate-600 bg-slate-800 text-white'
              : 'border border-gray-300 bg-white text-slate-900',
          ].join(' ')}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className={isDarkMode ? 'mb-2 block text-sm font-semibold text-slate-200' : 'mb-2 block text-sm font-semibold text-slate-700'}>
            ราคา
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={formState.price}
            onChange={(event) => handleChange('price', event.target.value)}
            placeholder="0.00"
            className={[
              'w-full rounded-md px-4 py-2 outline-none focus:border-blue-400',
              isDarkMode
                ? 'border border-slate-600 bg-slate-800 text-white'
                : 'border border-gray-300 bg-white text-slate-900',
            ].join(' ')}
          />
        </div>

        <div>
          <label htmlFor="quantity" className={isDarkMode ? 'mb-2 block text-sm font-semibold text-slate-200' : 'mb-2 block text-sm font-semibold text-slate-700'}>
            จำนวนเริ่มต้น
          </label>
          <input
            id="quantity"
            type="number"
            min="0"
            step="1"
            value={formState.quantity}
            onChange={(event) => handleChange('quantity', event.target.value)}
            className={[
              'w-full rounded-md px-4 py-2 outline-none focus:border-blue-400',
              isDarkMode
                ? 'border border-slate-600 bg-slate-800 text-white'
                : 'border border-gray-300 bg-white text-slate-900',
            ].join(' ')}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        เพิ่มสินค้า
      </button>
    </form>
  );
};

export default AddProductForm;