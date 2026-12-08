'use client';

import { useTranslations } from 'next-intl';
import { FaQuoteRight, FaLinkedin } from 'react-icons/fa';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  feedback: string;
  /** Optional public profile, e.g. LinkedIn. */
  url?: string;
}

interface TestimonialsProps {
  sectionRef: (el: HTMLElement | null) => void;
  testimonials: Testimonial[];
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

export default function Testimonials({ sectionRef, testimonials }: TestimonialsProps) {
  const t = useTranslations('testimonials');

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="min-h-screen flex flex-col justify-center mb-32 scroll-mt-24 opacity-0 translate-y-8 transition-all duration-700"
    >
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="h2 mb-4 sm:mb-6 text-center text-text-primary">
          <span className="text-text-muted font-mono body-sm">04.</span>{' '}
          {t('title')}
        </h2>
        <p className="body-lg text-text-tertiary text-center mb-8 sm:mb-12">
          {t('subtitle')}
        </p>

        <ul
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 ${
            testimonials.length > 2 ? 'lg:grid-cols-3' : 'max-w-4xl mx-auto'
          }`}
        >
          {testimonials.map((testimonial) => (
            <li key={testimonial.id} className="h-full">
              <figure className="relative h-full flex flex-col bg-bg-card/60 backdrop-blur-sm border border-border-primary rounded-xl p-6 sm:p-7 transition-all duration-300 hover:border-accent-primary hover:shadow-lg overflow-hidden">
                <FaQuoteRight
                  aria-hidden="true"
                  className="absolute -top-1 right-4 text-6xl text-accent-primary opacity-10"
                />
                <blockquote className="relative flex-grow text-text-secondary body-text leading-relaxed mb-6">
                  <p>{testimonial.feedback}</p>
                </blockquote>

                <figcaption className="flex items-center gap-3 pt-5 border-t border-border-primary">
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary text-text-inverse font-semibold body-sm flex items-center justify-center"
                  >
                    {initials(testimonial.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="body-text font-semibold text-text-primary leading-tight">
                      {testimonial.name}
                    </p>
                    <p className="body-sm text-text-tertiary leading-snug">
                      {testimonial.role}
                      <span className="text-text-muted"> · </span>
                      <span className="text-accent-primary">{testimonial.company}</span>
                    </p>
                  </div>
                  {testimonial.url && (
                    <a
                      href={testimonial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('profileLink', { name: testimonial.name })}
                      className="flex-shrink-0 text-text-muted hover:text-accent-primary transition-colors duration-200"
                    >
                      <FaLinkedin className="text-lg" />
                    </a>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
