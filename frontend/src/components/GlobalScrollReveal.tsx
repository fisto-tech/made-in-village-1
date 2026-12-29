'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CARD_ANIMATIONS = ['fade-up'];

const HEADING_ANIMATIONS = ['fade-up'];

export default function GlobalScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname?.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isSkipped = (el: Element) => {
      if (el.closest('nav, footer, .fixed, .sticky, [role="dialog"], [data-no-reveal]')) {
        return true;
      }
      const style = window.getComputedStyle(el);
      return style.position === 'fixed' || style.position === 'sticky';
    };

    // Assign uniform linear fade-up to top-level grid cards (avoid double-animating nested button grids)
    const gridItems = Array.from(
      document.querySelectorAll('main .grid > *, section .grid > *')
    ).filter(
      (el) =>
        !isSkipped(el) &&
        !el.hasAttribute('data-aos') &&
        !el.parentElement?.closest('[data-aos]')
    );

    gridItems.forEach((el, idx) => {
      const cardDelay = (idx % 4) * 100;
      el.setAttribute('data-aos', CARD_ANIMATIONS[0]);
      el.setAttribute('data-aos-delay', String(cardDelay));
      el.setAttribute('data-aos-duration', '600');
    });

    // Assign varied AOS animations to headings
    const headings = Array.from(
      document.querySelectorAll('main h1, main h2, main h3, section h1, section h2, section h3')
    ).filter(
      (el) =>
        !isSkipped(el) &&
        !el.hasAttribute('data-aos') &&
        !el.closest('[data-aos]')
    );

    headings.forEach((el) => {
      el.setAttribute('data-aos', HEADING_ANIMATIONS[0]);
      el.setAttribute('data-aos-duration', '600');
    });

    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 0,
    });

    // Support legacy .reveal* classes so section titles always become visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.01 }
    );
    document
      .querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach((el) => observer.observe(el));

    const refresh = () => AOS.refreshHard();
    refresh();
    const timer1 = setTimeout(refresh, 250);
    const timer2 = setTimeout(refresh, 800);
    window.addEventListener('load', refresh);

    return () => {
      observer.disconnect();
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('load', refresh);
    };
  }, [pathname]);

  return null;
}
