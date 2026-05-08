import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = requestLocale;

  // Ensure that the locale is valid
  if (!locale || !['en', 'es'].includes(locale)) {
    locale = 'es';
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
