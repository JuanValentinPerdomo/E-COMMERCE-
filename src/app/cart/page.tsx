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
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold mb-12 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Shopping Cart
          </h1>

          {paymentSuccess && (
            <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 rounded-xl p-4 mb-6 animate-pulse">
              <p className="text-green-800 dark:text-green-300 font-semibold">✅ Payment successful! Thank you for your purchase.</p>
            </div>
          )}

          {items.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-400 text-xl mb-6">Your cart is empty</p>
              <Link href="/" className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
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

              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 h-fit sticky top-20 border border-gray-200 dark:border-slate-700 shadow-lg dark:shadow-slate-900/50">
                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-100">Order Summary</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">Free</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-slate-700 pt-4 flex justify-between text-lg">
                    <span className="font-bold text-slate-900 dark:text-slate-100">Total</span>
                    <span className="font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent text-xl">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handlePayment}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 active:scale-95"
                >
                  Complete Payment
                </button>
                <Link
                  href="/"
                  className="block text-center mt-4 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition font-medium"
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
