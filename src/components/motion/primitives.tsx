'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  PARALLAX_SPEED,
} from '@/lib/motion-config';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LazyLottie = dynamic(
  () =>
    import('lottie-react').then(
      (mod) =>
        mod.LottieLight as React.ComponentType<{
          src: string | object;
          loop?: boolean | number;
          autoplay?: boolean;
          className?: string;
        }>
    ),
  {
    ssr: false,
    loading: () => <span className="inline-block w-full h-full" aria-hidden="true" />,
  }
);

/* -------------------------------------------------------------------------- */
/* 1. SmoothScrollProvider (Lenis + GSAP ScrollTrigger + Reduced Motion)      */
/* -------------------------------------------------------------------------- */
function RouteScrollSync({ lenisRef }: { lenisRef: React.RefObject<Lenis | null> }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, lenisRef]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <RouteScrollSync lenisRef={lenisRef} />
      </Suspense>
      {children}
    </MotionConfig>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Reveal & Stagger Primitives (Motion)                                    */
/* -------------------------------------------------------------------------- */
type RevealVariant = 'fadeUp' | 'fadeIn' | 'blurFocus' | 'scaleIn';

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'fadeUp',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialMap: Record<RevealVariant, Record<string, number | string>> = {
    fadeUp: { opacity: 0, y: MOTION_DISTANCE.standard },
    fadeIn: { opacity: 0 },
    blurFocus: { opacity: 0, y: MOTION_DISTANCE.subtle, filter: 'blur(6px)' },
    scaleIn: { opacity: 0, scale: 0.96 },
  };

  return (
    <motion.div
      initial={initialMap[variant]}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: MOTION_DURATION.base,
        delay,
        ease: MOTION_EASING.expoOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  interval = MOTION_STAGGER.normal,
}: {
  children: React.ReactNode;
  className?: string;
  interval?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: interval },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: MOTION_DISTANCE.subtle },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: MOTION_DURATION.base, ease: MOTION_EASING.expoOut },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SplitText (Editorial Mask & Blur-to-Sharp Word Reveal)                  */
/* -------------------------------------------------------------------------- */
export function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const containerMotionProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: MOTION_VIEWPORT };

  return (
    <Tag className={className}>
      <motion.span
        {...containerMotionProps}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: MOTION_STAGGER.tight,
              delayChildren: delay,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.04em]">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '105%', opacity: 0, filter: 'blur(4px)' },
                visible: {
                  y: '0%',
                  opacity: 1,
                  filter: 'blur(0px)',
                  transition: { duration: 0.55, ease: MOTION_EASING.expoOut },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ParallaxImage (GSAP ScrollTrigger Scrub + Optional Clip Reveal)         */
/* -------------------------------------------------------------------------- */
export function ParallaxImage({
  src,
  alt,
  fallbackSrc,
  className = '',
  imgClassName = '',
  speed = PARALLAX_SPEED.medium,
  clipReveal = false,
  horizontalShift = 0,
}: {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  clipReveal?: boolean;
  horizontalShift?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;

    const ctx = gsap.context(() => {
      if (clipReveal) {
        gsap.fromTo(
          wrapper,
          { clipPath: 'inset(8% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        img,
        { yPercent: -speed / 2, xPercent: -horizontalShift / 2, scale: 1.09 },
        {
          yPercent: speed / 2,
          xPercent: horizontalShift / 2,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [speed, clipReveal, horizontalShift]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onError={
          fallbackSrc
            ? (e) => {
                (e.target as HTMLImageElement).src = fallbackSrc;
              }
            : undefined
        }
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. AnimatedCounter (GSAP ScrollTrigger Numeric Count-Up)                   */
/* -------------------------------------------------------------------------- */
export function AnimatedCounter({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = elRef.current;
    if (!el) return;

    const match = value.match(/^([\d.,]+)(.*)$/);
    if (!match) return;

    const rawNum = match[1].replace(/,/g, '');
    const target = parseFloat(rawNum);
    const hasDecimal = match[1].includes('.');
    const decimals = hasDecimal ? (match[1].split('.')[1]?.length || 1) : 0;
    const hasComma = match[1].includes(',');
    const suffix = match[2] || '';

    const obj = { val: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 1.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          const formatted = hasDecimal
            ? obj.val.toFixed(decimals)
            : Math.round(obj.val).toString();
          const withCommas = hasComma
            ? Number(formatted).toLocaleString('en-US')
            : formatted;
          el.textContent = `${withCommas}${suffix}`;
        },
      });
    }, elRef);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. MagneticButton (Subtle Pointer-Following Microinteraction)              */
/* -------------------------------------------------------------------------- */
export function MagneticButton({
  children,
  className = '',
  strength = 6,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. FloatingElement (Ambient Low-Amplitude Motion, Honors Reduced Motion)   */
/* -------------------------------------------------------------------------- */
export function FloatingElement({
  children,
  className = '',
  distance = 5,
  duration = MOTION_DURATION.ambient,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [-distance, distance, -distance] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. LottiePulse (Lazy-Loaded Lightweight Medical Indicator)                 */
/* -------------------------------------------------------------------------- */
export function LottiePulse({
  animationData,
  className = '',
}: {
  animationData: Record<string, unknown>;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <span
        className={`inline-block w-2.5 h-2.5 rounded-full bg-[#1F7A63] ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <LazyLottie src={animationData} loop autoplay className="w-full h-full" />
    </div>
  );
}
