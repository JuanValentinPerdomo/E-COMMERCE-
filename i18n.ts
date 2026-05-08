import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'es'];

export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale puede ser una Promise en algunos casos
  const resolvedLocale = await Promise.resolve(requestLocale);
  const locale = (resolvedLocale || 'es') as string;

  if (!locales.includes(locale)) {
    throw new Error(`Invalid locale: ${locale}`);
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
