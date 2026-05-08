'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLanguage = (newLocale: string) => {
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    startTransition(() => {
      router.push(newPathname);
    });
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => switchLanguage('es')}
        disabled={isPending || locale === 'es'}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
          locale === 'es'
            ? 'bg-cyan-500 text-white'
            : 'bg-gray-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-gray-300 dark:hover:bg-slate-700'
        } disabled:opacity-50`}
      >
        ES
      </button>
      <button
        onClick={() => switchLanguage('en')}
        disabled={isPending || locale === 'en'}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
          locale === 'en'
            ? 'bg-cyan-500 text-white'
            : 'bg-gray-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-gray-300 dark:hover:bg-slate-700'
        } disabled:opacity-50`}
      >
        EN
      </button>
    </div>
  );
}
