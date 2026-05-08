'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useCartStore } from '@/store/cartStore';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function Header() {
  const t = useTranslations();
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
            🛍️
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            {t('header.logo')}
          </span>
        </Link>
        <nav className="flex gap-4 items-center">
          <Link
            href="/"
            className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium"
          >
            {t('header.products')}
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium"
          >
            <span>🛒 {t('header.cart')}</span>
            {totalItems > 0 && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
