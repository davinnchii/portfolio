'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import TypingText from './TypingText';
import GhostAnimation from './GhostAnimation';
import SocialLinks from './SocialLinks';
// import LaptopAnimation from './LaptopAnimation';

interface HeroProps {
  isVisible: boolean;
  typingPhase: number;
  setTypingPhase: (phase: number) => void;
  sectionRef?: (el: HTMLElement | null) => void;
}

export default function Hero({ isVisible, typingPhase, setTypingPhase, sectionRef }: HeroProps) {
  const t = useTranslations('hero');
  
  useEffect(() => {
    // Typing animation sequence
    const typingSequence = setTimeout(() => {
      setTypingPhase(1);
      setTimeout(() => {
        setTypingPhase(2);
      }, 1000);
      setTimeout(() => {
        setTypingPhase(3);
      }, 3000);
    }, 500);
    return () => clearTimeout(typingSequence);
  }, [setTypingPhase]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`relative min-h-screen flex flex-col justify-center items-center text-center lg:items-start lg:text-left mb-32 px-4 sm:px-6 lg:px-0 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <GhostAnimation />
      {/* <LaptopAnimation /> */}
      
      
      <div className="relative z-10 mb-4 max-w-4xl w-full lg:max-w-[58%]">
        {typingPhase >= 0 && (
          <p className="body-lg text-text-tertiary mb-2">
            <TypingText
              key="intro-0"
              text={t('greeting')}
              showCursor={typingPhase === 0}
              speed={100}
            />
          </p>
        )}
        {typingPhase >= 1 && (
          <h1 className="h1 mb-4 text-text-primary">
            <TypingText
              key="name-1"
              text={t('name')}
              showCursor={typingPhase === 1}
              speed={80}
            />
          </h1>
        )}
        {typingPhase >= 2 && (
          <h2 className="h2 mb-6 text-text-secondary">
            <TypingText
              key="tagline-2"
              text={t('tagline')}
              showCursor={typingPhase === 2}
              speed={45}
            />
          </h2>
        )}
        {typingPhase >= 3 && (
          <p className="body-lg text-text-secondary max-w-2xl mx-auto lg:mx-0 animate-fade-in">
            {t('description')}
          </p>
        )}
      </div>
      <div className="relative z-10 mt-8 flex flex-col items-center lg:items-start gap-5">
        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
          <a
            href="#projects"
            className="inline-flex items-center px-6 sm:px-8 py-3 rounded-lg bg-accent-hover dark:bg-accent-active text-white body-sm font-semibold shadow-md hover:bg-accent-active hover:shadow-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            {t('cta')}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-6 sm:px-8 py-3 rounded-lg border border-accent-primary text-text-primary body-sm font-semibold hover:bg-accent-light transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            {t('ctaSecondary')}
          </a>
        </div>
        <SocialLinks className="justify-center lg:justify-start -ml-3" />
      </div>
    </section>
  );
}

