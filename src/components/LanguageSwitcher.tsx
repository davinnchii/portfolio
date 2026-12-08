'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'no', label: 'NO', name: 'Norsk' },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('language');

  return (
    <div
      role="group"
      aria-label={t('label')}
      className="inline-flex p-0.5 rounded-lg bg-bg-card/80 border border-border-secondary shadow-sm"
    >
      {languages.map((lang) => {
        const isCurrent = locale === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            lang={lang.code}
            aria-label={lang.name}
            aria-pressed={isCurrent}
            onClick={() => !isCurrent && router.replace(pathname, { locale: lang.code })}
            className={`px-2.5 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${
              isCurrent
                ? 'bg-accent-hover dark:bg-accent-active text-white'
                : 'text-text-tertiary hover:text-text-primary hover:bg-accent-light'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
