'use client';

import { CartItem as CartItemType } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const subtotal = item.product.price * item.quantity;

  return (
    <div className="flex gap-4 bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 hover:shadow-lg dark:hover:shadow-slate-900/50 transition-all">
      <div className="w-24 h-24 bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
        <img
          src={item.product.image}
          alt={item.product.title}
          className="w-full h-full object-contain p-2"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">{item.product.title}</h3>
        <p className="text-gray-600 dark:text-slate-400 text-sm mb-3 capitalize">{item.product.category}</p>
        <div className="flex items-center gap-4">
          <div>
            <span className="font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              ${item.product.price}
            </span>
            <span className="text-gray-500 dark:text-slate-400 text-sm ml-2">x {item.quantity}</span>
          </div>
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100">${subtotal.toFixed(2)}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 justify-center">
        <div className="flex gap-1 bg-gray-100 dark:bg-slate-700 rounded-lg p-1">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="px-2 py-1 bg-white dark:bg-slate-600 rounded disabled:opacity-30 hover:bg-gray-50 dark:hover:bg-slate-500 transition text-sm font-semibold"
          >
            −
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
            className="w-12 border-0 dark:bg-slate-700 dark:text-slate-100 rounded px-2 py-1 text-center text-sm bg-transparent"
          />
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="px-2 py-1 bg-white dark:bg-slate-600 rounded hover:bg-gray-50 dark:hover:bg-slate-500 transition text-sm font-semibold"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removeItem(item.product.id)}
          className="bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-semibold transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
