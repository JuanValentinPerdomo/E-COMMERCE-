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
    <div className="flex gap-4 bg-gray-50 p-4 rounded-lg border">
      <img
        src={item.product.image}
        alt={item.product.title}
        className="w-24 h-24 object-contain"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{item.product.title}</h3>
        <p className="text-gray-600 text-sm mb-2">{item.product.category}</p>
        <div className="flex items-center gap-4">
          <div>
            <span className="font-bold text-cyan-600">${item.product.price}</span>
            <span className="text-gray-500 text-sm ml-2">x {item.quantity}</span>
          </div>
          <span className="text-lg font-bold">${subtotal.toFixed(2)}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 justify-center">
        <div className="flex gap-2">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="px-2 py-1 bg-gray-300 disabled:opacity-50 rounded"
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
            className="w-12 border rounded px-2 py-1 text-center"
          />
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="px-2 py-1 bg-gray-300 rounded"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removeItem(item.product.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
