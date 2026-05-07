'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header/Header';
import { CartItem } from '@/components/Cart/CartItem';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getSubtotal());
  const clearCart = useCartStore((state) => state.clearCart);

  const handlePayment = () => {
    if (items.length === 0) return;
    setPaymentSuccess(true);
    clearCart();
    setTimeout(() => setPaymentSuccess(false), 5000);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8 text-slate-900">Shopping Cart</h1>

          {paymentSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">✅ Payment successful! Thank you for your purchase.</p>
            </div>
          )}

          {items.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-slate-600 text-lg mb-4">Your cart is empty</p>
              <Link href="/" className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded transition">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                {items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>

              <div className="bg-white rounded-lg p-6 h-fit sticky top-20">
                <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span className="font-semibold">Free</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-cyan-600">${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handlePayment}
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded font-semibold transition"
                >
                  Pagar
                </button>
                <Link
                  href="/"
                  className="block text-center mt-3 text-cyan-600 hover:text-cyan-700 transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
