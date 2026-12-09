'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

interface Slide {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    tag: '100% Natural & Village Crafted',
    title: 'Pure Tradition, Nourishing Every Home',
    subtitle:
      'Handpicked from rural farms and stone-ground in small batches to preserve authentic taste and everyday nutrition.',
    ctaLabel: 'Explore Products',
    ctaHref: '/products',
    image: '/images/hero-banner-background.webp',
  },
  {
    id: 2,
    tag: 'Wholesome Daily Malts',
    title: 'Banana & Sweet Potato Malts',
    subtitle:
      'Zero preservatives, zero refined sugar. Crafted with care for growing kids, busy mornings, and mindful families.',
    ctaLabel: 'Shop Top Malts',
    ctaHref: '/products',
    image: '/images/our-process.webp',
  },
  {
    id: 3,
    tag: 'Farm to Your Kitchen',
    title: 'Rooted in Rural Heritage',
    subtitle:
      'Every jar supports local village farmers and brings honest, chemical-free goodness straight to your table.',
    ctaLabel: 'Our Story',
    ctaHref: '/about',
    image: '/images/hero-banner-image-placeholder.webp',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section
      aria-label="Hero Carousel"
      className="relative w-full h-[82vh] min-h-[540px] max-h-[820px] overflow-hidden bg-[#2b2118] pt-16"
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-[6000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1f1811]/85 via-[#1f1811]/55 to-transparent" />

            <div className="relative z-20 max-w-7xl mx-auto h-full px-6 md:px-12 flex flex-col justify-center">
              <div className="max-w-2xl space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#f5df96] text-xs font-semibold tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  {slide.tag}
                </span>

                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#fcf9f2] leading-[1.1] tracking-tight">
                  {slide.title}
                </h1>

                <p className="font-body text-base sm:text-lg text-[#eeddb9]/90 max-w-xl leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4f5a30] hover:bg-[#3f4825] text-[#fcf9f2] font-semibold text-sm tracking-wide transition-all shadow-lg hover:shadow-xl"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#eeddb9]/50 hover:bg-[#fcf9f2]/10 text-[#fcf9f2] font-semibold text-sm tracking-wide transition-all"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm border border-white/15 transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm border border-white/15 transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              index === current ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

