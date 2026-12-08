'use client';

import { useTranslations } from 'next-intl';
import { FaGraduationCap, FaUniversity, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

export type EducationStatus = 'completed' | 'inProgress' | 'incomplete';

export interface Education {
  period: string;
  institution: string;
  degree: string;
  description: string;
  /** 'degree' for universities, 'course' for bootcamps and courses. Defaults to 'degree'. */
  type?: 'degree' | 'course';
  status?: EducationStatus;
  location?: string;
  /** Short skill or subject tags shown under the description. */
  skills?: string[];
  projectId?: number;
}

interface EducationProps {
  sectionRef: (el: HTMLElement | null) => void;
  education: Education[];
  scrollToProject?: (projectId: number) => void;
}

const statusStyles: Record<EducationStatus, string> = {
  completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  inProgress: 'bg-accent-light text-accent-primary border-border-accent',
  incomplete: 'bg-text-muted/10 text-text-tertiary border-border-secondary',
};

export default function Education({ sectionRef, education, scrollToProject }: EducationProps) {
  const t = useTranslations('education');

  return (
    <section
      ref={sectionRef}
      id="education"
      className="min-h-screen flex flex-col justify-center mb-32 scroll-mt-24 opacity-0 translate-y-8 transition-all duration-700"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="h2 mb-8 sm:mb-12 text-center text-text-primary">
          <span className="text-text-muted font-mono body-sm">02.</span>{' '}
          {t('title')}
        </h2>

        <ol className="relative">
          {/* Timeline rail */}
          <span
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-accent-primary via-border-accent to-transparent"
          />

          {education.map((edu, index) => {
            const Icon = edu.type === 'course' ? FaGraduationCap : FaUniversity;
            const isLast = index === education.length - 1;

            return (
              <li
                key={`${edu.institution}-${edu.period}`}
                className={`relative pl-14 sm:pl-20 ${isLast ? '' : 'pb-8 sm:pb-10'}`}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ring-4 ring-bg-primary ${
                    edu.status === 'incomplete'
                      ? 'bg-bg-card border border-border-accent text-accent-primary'
                      : 'bg-accent-primary text-text-inverse'
                  }`}
                >
                  <Icon className="text-base sm:text-lg" />
                </span>

                <article className="group bg-bg-card/60 backdrop-blur-sm border border-border-primary rounded-xl p-5 sm:p-6 transition-all duration-300 hover:border-accent-primary hover:shadow-lg">
                  <header className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
                    <span className="font-mono body-sm text-accent-primary">{edu.period}</span>
                    {edu.status && (
                      <span
                        className={`body-sm font-medium px-2.5 py-0.5 rounded-full border ${statusStyles[edu.status]}`}
                      >
                        {t(`status.${edu.status}`)}
                      </span>
                    )}
                  </header>

                  <h3 className="h4 text-text-primary mb-1">{edu.degree}</h3>
                  <p className="body-text font-medium text-text-secondary flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                    <span>{edu.institution}</span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1 body-sm font-normal text-text-tertiary">
                        <FaMapMarkerAlt aria-hidden="true" className="text-xs" />
                        {edu.location}
                      </span>
                    )}
                  </p>

                  <p className="text-text-tertiary body-text">{edu.description}</p>

                  {edu.skills && edu.skills.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mt-4" aria-label={t('skillsLabel')}>
                      {edu.skills.map((skill) => (
                        <li
                          key={skill}
                          className="body-sm font-mono px-2.5 py-1 rounded-md bg-accent-light text-text-secondary"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}

                  {edu.projectId && scrollToProject && (
                    <button
                      type="button"
                      onClick={() => scrollToProject(edu.projectId!)}
                      className="mt-5 inline-flex items-center gap-2 body-sm font-medium text-accent-primary hover:text-accent-hover transition-colors duration-200"
                    >
                      {t('viewProject')}
                      <FaArrowRight aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
