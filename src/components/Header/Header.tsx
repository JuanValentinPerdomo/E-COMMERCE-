'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';

export function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          eCommerce
        </Link>
        <nav className="flex gap-6 items-center">
          <Link href="/" className="hover:text-cyan-400 transition">
            Products
          </Link>
          <Link href="/cart" className="flex items-center gap-2 hover:text-cyan-400 transition">
            <span>🛒 Cart</span>
            {totalItems > 0 && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
