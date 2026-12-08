'use client';

import { useTranslations } from 'next-intl';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { contactLinks } from '@/data/links';

interface SocialLinksProps {
  className?: string;
}

export default function SocialLinks({ className = '' }: SocialLinksProps) {
  const t = useTranslations('links');

  const links = [
    { key: 'github', href: contactLinks.github, label: t('github'), icon: FaGithub, external: true },
    { key: 'linkedin', href: contactLinks.linkedin, label: t('linkedin'), icon: FaLinkedin, external: true },
    { key: 'email', href: contactLinks.email && `mailto:${contactLinks.email}`, label: t('email'), icon: FaEnvelope, external: false },
    { key: 'cv', href: contactLinks.cv, label: t('cv'), icon: FaFileAlt, external: true },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-2 list-none ${className}`}>
      {links.map(({ key, href, label, icon: Icon, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex items-center gap-2 px-3 py-2 min-h-11 rounded-lg body-sm font-medium text-text-secondary hover:text-accent-primary hover:bg-accent-light transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
