'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CARD_VARIANTS: gsap.TweenVars[] = [
  { opacity: 0, x: -36, y: 28 },         // Straight diagonal from bottom-left
  { opacity: 0, x: 36, y: 28 },          // Straight diagonal from bottom-right
  { opacity: 0, scale: 0.94, y: 24 },    // Smooth scale pop-in
  { opacity: 0, x: -28, y: -20 },        // Straight diagonal from top-left
  { opacity: 0, x: 28, y: -20 },         // Straight diagonal from top-right
];

const HEADING_VARIANTS: gsap.TweenVars[] = [
  { opacity: 0, x: -40 },                // Slide from left
  { opacity: 0, x: 40 },                 // Slide from right
  { opacity: 0, y: 24 },                 // Smooth fade up
  { opacity: 0, scale: 0.95 },           // Soft zoom in
];

const TEXT_VARIANTS: gsap.TweenVars[] = [
  { opacity: 0, x: -24, y: 12 },
  { opacity: 0, x: 24, y: 12 },
  { opacity: 0, y: 18 },
];

export default function GlobalScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname?.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Preserve legacy class-based reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05 }
    );

    const ctx = gsap.context(() => {
      const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale'
      );
      revealElements.forEach((el) => observer.observe(el));

      const isSkipped = (el: Element) => {
        if (el.closest('nav, .fixed, .sticky, [role="dialog"], [data-no-reveal]')) {
          return true;
        }
        const style = window.getComputedStyle(el);
        return style.position === 'fixed' || style.position === 'sticky';
      };

      // Straight diagonal + smooth opacity reveals for cards / grid children
      const gridItems = Array.from(
        document.querySelectorAll('main .grid > *, section .grid > *')
      ).filter((el) => !isSkipped(el) && !el.hasAttribute('data-gsap-revealed'));

      gridItems.forEach((el, idx) => {
        el.setAttribute('data-gsap-revealed', 'true');
        const fromVars = CARD_VARIANTS[idx % CARD_VARIANTS.length];
        gsap.fromTo(el, fromVars, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.75,
          delay: (idx % 4) * 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });

      // Smooth directional opacity reveals for headings
      const headings = Array.from(
        document.querySelectorAll('main h1, main h2, main h3, section h1, section h2, section h3')
      ).filter(
        (el) =>
          !isSkipped(el) &&
          !el.hasAttribute('data-gsap-revealed') &&
          !el.closest('[data-gsap-revealed]')
      );

      headings.forEach((el, idx) => {
        el.setAttribute('data-gsap-revealed', 'true');
        const fromVars = HEADING_VARIANTS[idx % HEADING_VARIANTS.length];
        gsap.fromTo(el, fromVars, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });

      // Smooth opacity reveals for paragraphs, forms, buttons, images, and footer
      const blocks = Array.from(
        document.querySelectorAll('main p, main form, main img, section > div > p, footer')
      ).filter(
        (el) =>
          !isSkipped(el) &&
          !el.hasAttribute('data-gsap-revealed') &&
          !el.closest('[data-gsap-revealed]')
      );

      blocks.forEach((el, idx) => {
        el.setAttribute('data-gsap-revealed', 'true');
        const fromVars = TEXT_VARIANTS[idx % TEXT_VARIANTS.length];
        gsap.fromTo(el, fromVars, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(refreshTimer);
      observer.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
