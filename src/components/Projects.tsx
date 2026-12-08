'use client';

import { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Mousewheel } from 'swiper/modules';
import { FaArrowLeft, FaArrowRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import {
  SiShopify,
  SiJavascript,
  SiCss3,
  SiHtml5,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiTypescript,
  SiReact,
  SiSass,
  SiMui,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiGreensock,
  SiVercel,
} from 'react-icons/si';
import { HiCode } from 'react-icons/hi';
import type { Swiper as SwiperType } from 'swiper';
import type { IconType } from 'react-icons';

import 'swiper/css';

// Tech icon mapping
const techIcons: Record<string, IconType> = {
  Shopify: SiShopify,
  Liquid: HiCode,
  JavaScript: SiJavascript,
  CSS: SiCss3,
  HTML: SiHtml5,
  'Next.js': SiNextdotjs,
  TailwindCSS: SiTailwindcss,
  'Framer Motion': SiFramer,
  TypeScript: SiTypescript,
  React: SiReact,
  Sass: SiSass,
  MaterialUI: SiMui,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  Express: SiExpress,
  GSAP: SiGreensock,
  Vercel: SiVercel,
};

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image?: string;
  link?: string;
  github?: string;
}

interface ProjectsProps {
  sectionRef: (el: HTMLElement | null) => void;
  projects: Project[];
}

export interface ProjectsRef {
  goToProject: (projectId: number) => void;
  getCurrentSlideIndex: () => number;
  getTotalSlides: () => number;
  isAtEnd: () => boolean;
  isAtBeginning: () => boolean;
  slideNext: () => void;
  slidePrev: () => void;
}

// A placeholder link ("#") is treated as no link at all
const realLink = (href?: string) => (href && href !== '#' ? href : undefined);

const pad = (n: number) => String(n).padStart(2, '0');

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) {
    return (
      <div className="w-full h-full bg-accent-light flex items-center justify-center">
        <span className="text-text-muted text-sm">No preview available</span>
      </div>
    );
  }
  return (
    <Image
      src={project.image}
      alt={project.title}
      fill
      // Screenshots are full-page captures: show the top of the page, not the middle
      className="object-cover object-top"
      sizes={sizes}
    />
  );
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((name) => {
        const Icon = techIcons[name] || HiCode;
        return (
          <li
            key={name}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-accent-light rounded-lg text-text-secondary border border-border-accent"
          >
            <Icon className="text-sm flex-shrink-0" aria-hidden="true" />
            <span className="body-sm font-medium">{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const t = useTranslations('projects');
  const link = realLink(project.link);
  const github = realLink(project.github);
  if (!link && !github) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-primary text-text-inverse body-sm font-medium hover:bg-accent-hover transition-colors duration-200"
        >
          <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
          {t('viewProject').replace('→', '').trim()}
        </a>
      )}
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-accent text-text-primary body-sm font-medium hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
        >
          <FaGithub className="text-sm" aria-hidden="true" />
          {t('github').replace('→', '').trim()}
        </a>
      )}
    </div>
  );
}

const navButtonClass =
  'flex items-center justify-center w-11 h-11 rounded-xl bg-accent-light border border-border-accent text-text-secondary shadow-sm hover:border-accent-primary hover:text-accent-primary active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border-accent disabled:hover:text-text-secondary';

const Projects = forwardRef<ProjectsRef, ProjectsProps>(({ sectionRef, projects }, ref) => {
  const t = useTranslations('projects');
  const [activeIndex, setActiveIndex] = useState(0);
  // Separate carousels for desktop and for phones/tablets; only one is visible at a time
  const desktopSwiperRef = useRef<SwiperType | null>(null);
  const mobileSwiperRef = useRef<SwiperType | null>(null);

  const visibleSwiper = () =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
      ? desktopSwiperRef.current
      : mobileSwiperRef.current;

  const goTo = (index: number) => {
    setActiveIndex(index);
    desktopSwiperRef.current?.slideTo(index);
    mobileSwiperRef.current?.slideTo(index);
  };

  const handleSlideChange = (swiper: SwiperType) => {
    const index = swiper.realIndex;
    setActiveIndex(index);
    // Keep the hidden carousel in step so resizing doesn't jump to another project
    const other = swiper === desktopSwiperRef.current ? mobileSwiperRef.current : desktopSwiperRef.current;
    if (other && other.realIndex !== index) other.slideTo(index, 0);
  };

  const total = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  useImperativeHandle(ref, () => ({
    goToProject: (projectId: number) => {
      const projectIndex = projects.findIndex((p) => p.id === projectId);
      if (projectIndex === -1) return;
      goTo(projectIndex);
    },
    getCurrentSlideIndex: () => visibleSwiper()?.realIndex ?? activeIndex,
    getTotalSlides: () => total,
    isAtEnd: () => !!visibleSwiper()?.isEnd,
    isAtBeginning: () => !!visibleSwiper()?.isBeginning,
    slideNext: () => visibleSwiper()?.slideNext(),
    slidePrev: () => visibleSwiper()?.slidePrev(),
  }));

  // Counter, dots and arrows, shared by both carousels
  const renderControls = () => (
    <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono body-sm text-text-secondary tabular-nums">
                  {pad(activeIndex + 1)} <span className="text-text-muted">/ {pad(total)}</span>
                </span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label={t('title')}>
                  {projects.map((project, index) => (
                    <button
                      key={project.id}
                      role="tab"
                      aria-selected={index === activeIndex}
                      aria-label={project.title}
                      onClick={() => goTo(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === activeIndex ? 'w-6 bg-accent-primary' : 'w-2 bg-text-muted/50 hover:bg-text-muted'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => visibleSwiper()?.slidePrev()}
                  disabled={activeIndex === 0}
                  className={navButtonClass}
                  aria-label="Previous project"
                >
                  <FaArrowLeft aria-hidden="true" />
                </button>
                <button
                  onClick={() => visibleSwiper()?.slideNext()}
                  disabled={activeIndex === total - 1}
                  className={navButtonClass}
                  aria-label="Next project"
                >
                  <FaArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
  );

  if (!active) return null;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="min-h-screen flex flex-col justify-center py-16 md:py-12 lg:py-8 opacity-0 translate-y-8 transition-all duration-700"
    >
      <div className="max-w-6xl xl:max-w-7xl mx-auto w-full px-4">
        <div className="mb-8 [@media(min-width:1024px)_and_(max-height:800px)]:mb-5 text-center">
          <h2 className="h2 mb-3 sm:mb-4 text-text-primary">
            <span className="text-text-muted font-mono body-sm">03.</span> {t('title')}
          </h2>
          <p className="body-text text-text-tertiary">{t('subtitle')}</p>
        </div>

        {/* Mobile & tablet: swipeable cards */}
        <div className="lg:hidden">
          <Swiper
            modules={[A11y]}
            // On phones the next card peeks in from the right, hinting that the cards can be swiped
            slidesPerView={1.08}
            spaceBetween={12}
            breakpoints={{ 768: { slidesPerView: 1, spaceBetween: 16 } }}
            speed={400}
            onSwiper={(swiper) => {
              mobileSwiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            className="projects-swiper projects-swiper-cards"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <article className="h-full bg-accent-light border border-border-accent rounded-xl p-5 sm:p-6 shadow-lg md:flex md:gap-6">
                  <div className="relative w-full md:w-1/2 md:self-start aspect-[16/10] mb-5 md:mb-0 flex-shrink-0 rounded-lg overflow-hidden border border-border-accent">
                    <ProjectImage project={project} sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                  <div className="flex-1 flex flex-col gap-4 min-w-0">
                    <h3 className="h4 text-text-primary break-words leading-tight">{project.title}</h3>
                    <p className="body-sm text-text-tertiary leading-relaxed break-words">{project.description}</p>
                    <TechList tech={project.tech} />
                    <div className="mt-auto pt-1">
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mt-5">
            {renderControls()}
          </div>
        </div>

        {/* Desktop: preview carousel with details beside it */}
        <div className="hidden lg:grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 xl:gap-14 items-center">
          <div className="min-w-0">
            <div className="rounded-2xl overflow-hidden border border-border-accent shadow-2xl bg-accent-light">
              <Swiper
                modules={[A11y, Mousewheel]}
                slidesPerView={1}
                spaceBetween={24}
                speed={500}
                grabCursor
                // Two-finger horizontal trackpad swipes change project; vertical scrolling still moves the page
                mousewheel={{ forceToAxis: true, thresholdDelta: 20 }}
                onSwiper={(swiper) => {
                  desktopSwiperRef.current = swiper;
                }}
                onSlideChange={handleSlideChange}
                className="projects-swiper"
              >
                {projects.map((project) => (
                  <SwiperSlide key={project.id}>
                    <div className="relative w-full aspect-[16/10] max-h-[62vh]">
                      <ProjectImage
                        project={project}
                        sizes="(max-width: 1280px) 60vw, 760px"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="mt-5">
              {renderControls()}
            </div>
          </div>

          {/* Details of the active project */}
          <div key={active.id} className="min-w-0 flex flex-col gap-4 xl:gap-5 animate-fade-in" aria-live="polite">
            <div>
              <h3 className="h4 text-text-primary break-words leading-tight">{active.title}</h3>
              <span className="block w-16 h-[2px] bg-accent-primary mt-3" />
            </div>
            <p className="body-sm text-text-tertiary leading-relaxed break-words">{active.description}</p>
            <TechList tech={active.tech} />
            <ProjectLinks project={active} />
          </div>
        </div>
      </div>
    </section>
  );
});

Projects.displayName = 'Projects';

export default Projects;
