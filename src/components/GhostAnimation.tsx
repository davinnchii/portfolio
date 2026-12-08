'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function GhostAnimation() {
  const ghostRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const ghostPositionRef = useRef({ x: 0, y: 0, scale: 1 });
  const animationFrameRef = useRef<number | undefined>(undefined);
  const [isDesktop, setIsDesktop] = useState(false);
  const [hasMouse, setHasMouse] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect the "reduce motion" system setting
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Detect if device has a mouse/pointer
  useEffect(() => {
    // Check for precise pointing device (mouse, trackpad)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    
    const checkMouse = () => {
      setHasMouse(mediaQuery.matches);
    };
    
    // Initial check
    checkMouse();
    
    // Listen for changes (e.g., when external mouse is connected/disconnected)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', checkMouse);
      return () => mediaQuery.removeEventListener('change', checkMouse);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(checkMouse);
      return () => mediaQuery.removeListener(checkMouse);
    }
  }, []);

  // 👻 Cursor-reactive ghost (desktop with a mouse only).
  // Writes the transform straight to the DOM instead of re-rendering React every frame,
  // runs only while the ghost is still catching up, and sleeps while the hero is off-screen.
  useEffect(() => {
    const ghost = ghostRef.current;
    const container = containerRef.current;

    const applyTransform = () => {
      if (!ghost) return;
      const { x, y, scale } = ghostPositionRef.current;
      ghost.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
    };

    if (!isDesktop || !hasMouse || reducedMotion || !ghost || !container) {
      ghostPositionRef.current = { x: 0, y: 0, scale: 1 };
      applyTransform();
      return;
    }

    let inView = true;
    // Small range so the ghost stays in its own column and never drifts over the hero text
    const maxMovement = 40;
    const easing = 0.1;

    const stop = () => {
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = undefined;
      }
    };

    const animate = () => {
      animationFrameRef.current = undefined;
      if (!inView) return;

      const rect = ghost.getBoundingClientRect();
      const current = ghostPositionRef.current;
      // Resting center of the ghost, without the offset we applied ourselves
      const restX = rect.left + rect.width / 2 - current.x;
      const restY = rect.top + rect.height / 2 - current.y;

      const { x: mx, y: my } = mouseRef.current;
      const dx = mx - restX;
      const dy = my - restY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const interactionRadius = window.screen.width;

      let targetX = 0;
      let targetY = 0;
      let targetScale = 1;
      if (distance < interactionRadius && mx > 0 && my > 0) {
        const intensity = 1 - distance / interactionRadius;
        targetX = Math.max(-maxMovement, Math.min(maxMovement, dx * intensity * 0.3));
        targetY = Math.max(-maxMovement, Math.min(maxMovement, dy * intensity * 0.3));
        targetScale = 1 + intensity * 0.05;
      }

      const next = {
        x: current.x + (targetX - current.x) * easing,
        y: current.y + (targetY - current.y) * easing,
        scale: current.scale + (targetScale - current.scale) * easing,
      };
      ghostPositionRef.current = next;
      applyTransform();

      const settled =
        Math.abs(targetX - next.x) < 0.1 &&
        Math.abs(targetY - next.y) < 0.1 &&
        Math.abs(targetScale - next.scale) < 0.001;
      if (!settled) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    const kick = () => {
      if (inView && animationFrameRef.current === undefined) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      kick();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) kick();
      else stop();
    });
    visibilityObserver.observe(container);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    kick();

    return () => {
      stop();
      visibilityObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDesktop, hasMouse, reducedMotion]);

  return (
    <>
      {/* Desktop: Right side with cursor-reactive animation */}
      <div
        ref={containerRef}
        className="absolute inset-y-0 right-0 w-[40%] pointer-events-none overflow-hidden hidden lg:block"
      >
        <div
          ref={isDesktop ? ghostRef : null}
          className={`absolute top-1/2 left-1/2 opacity-60 dark:opacity-70 ${hasMouse ? '' : 'animate-ghost-float'}`}
          style={{
            transform: 'translate(-50%, -50%)',
            filter: 'drop-shadow(0 0 20px rgba(99,102,241,0.3)) blur(1px)',
            willChange: 'transform',
          }}
        >
          <div className="relative w-[200px] h-[233px] lg:w-[250px] lg:h-[292px] xl:w-[300px] xl:h-[350px]">
            <Image
              src="/ghost.png"
              alt=""
              fill
              className="object-contain drop-shadow-2xl select-none"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Soft glow behind ghost (desktop) */}
        <div
          className="absolute rounded-full blur-3xl opacity-40 dark:opacity-60"
          style={{
            top: '50%',
            left: '50%',
            width: 'clamp(200px, 25vw, 300px)',
            height: 'clamp(200px, 25vw, 300px)',
            background: 'radial-gradient(circle, rgba(99,102,241,0.2), transparent 70%)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* Mobile/Tablet: Under button with static animation */}
      <div className="absolute inset-0 pointer-events-none overflow-visible lg:hidden">
        <div
          className="absolute top-[calc(50vh+15rem)] md:top-[calc(50vh+13rem)] left-1/2 -translate-x-1/2 opacity-50 dark:opacity-70 animate-ghost-float"
          style={{
            filter: 'drop-shadow(0 0 20px rgba(99,102,241,0.3)) blur(1px)',
            willChange: 'transform',
          }}
        >
          <div className="relative w-[120px] h-[140px] sm:w-[150px] sm:h-[175px]">
            <Image
              src="/ghost.png"
              alt=""
              fill
              className="object-contain drop-shadow-2xl select-none"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Soft glow behind ghost (mobile/tablet) */}
        <div
          className="absolute rounded-full blur-3xl opacity-30 dark:opacity-50"
          style={{
            top: 'calc(50vh + 21rem)',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(99,102,241,0.2), transparent 70%)',
          }}
        />
      </div>
    </>
  );
}
