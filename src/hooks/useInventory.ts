import { useState } from 'react';
import type { Product } from '../types';

type ProductDraft = Omit<Product, 'id'>;

const initialProducts: Product[] = [
  { id: 1, name: 'Notebook A5', price: 59, quantity: 12 },
  { id: 2, name: 'Blue Pen', price: 25, quantity: 48 },
  { id: 3, name: 'USB-C Cable', price: 199, quantity: 5 },
  { id: 4, name: 'Desk Lamp', price: 890, quantity: 0 },
];

const getNextId = (products: Product[]) =>
  products.reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const addProduct = (productDraft: ProductDraft) => {
    const name = productDraft.name.trim();
    const price = Number(productDraft.price);
    const quantity = Math.max(0, Math.floor(Number(productDraft.quantity)));

    if (!name || Number.isNaN(price) || price < 0 || Number.isNaN(quantity)) {
      return;
    }

    setProducts((currentProducts) => [
      ...currentProducts,
      {
        id: getNextId(currentProducts),
        name,
        price,
        quantity,
      },
    ]);
  };

  const updateQuantity = (id: number, delta: number) => {
    if (delta === 0) {
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(0, product.quantity + delta),
            }
          : product,
      ),
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    );
  };

  return { products, addProduct, updateQuantity, deleteProduct };
};