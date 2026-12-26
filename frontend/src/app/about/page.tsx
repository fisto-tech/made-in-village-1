'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Icon } from '@iconify/react';

const PILLARS = [
  {
    title: 'Our Mission',
    description:
      'To deliver wholesome, traditional foods that support healthy and happy living.',
    icon: 'pajamas:issue-type-objective',
  },
  {
    title: 'Our Vision',
    description:
      'To be a trusted household brand for natural, village-inspired food products.',
    icon: 'akar-icons:eye',
  },
  {
    title: 'Our Values',
    description:
      'Purity, quality, sustainability, and a deep respect for our farming communities.',
    icon: 'basil:diamond-outline',
  },
];

const WHY_CHOOSE = [
  { label: '100%\nNatural', icon: 'ph:plant-fill' },
  { label: 'No\nPreservatives', icon: 'uix-solid:chemistry' },
  { label: 'Traditional\nRecipes', icon: 'streamline-plump:wheat-solid' },
  { label: 'Healthy &\nNutritious', icon: 'bi:heart-pulse-fill' },
  { label: 'Trusted\nQuality', icon: 'iconoven:seedling-hand' },
];

export default function AboutPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#faf3e5] text-[#2c1f14]">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative w-full pt-14 md:pt-16 overflow-hidden bg-[#fdf3d7]">
        <img
          src="/images/about-us/about-us-hero-bg.webp"
          alt="Made in Village organic products banner"
          className="w-full h-auto block min-h-[260px] max-h-[540px] lg:max-h-[600px] xl:max-h-[680px] object-cover object-bottom"
        />
        <div className="absolute inset-0 pt-14 md:pt-16 flex items-start z-10">
          <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-20 pt-8 sm:pt-14 md:pt-20 lg:pt-24">
            <div className="relative inline-block max-w-xl">
              {/* Soft layer blur glow directly behind text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-20 -inset-y-12 -z-10 rounded-full"
                style={{
                  background: '#FFEFCE',
                  filter: 'blur(55px)',
                }}
              />
              <h1
                className="text-4xl sm:text-6xl lg:text-[84px] xl:text-[96px] font-bold text-[#3c4d14] leading-[1.06] tracking-tight mb-4"
                style={{ fontFamily: "'Poetsen One', sans-serif" }}
              >
                About Us
              </h1>
              <p className="text-stone-950 font-body font-semibold text-base sm:text-xl lg:text-[26px] leading-relaxed">
                Rooted in Tradition,
                <br />
                <span className="font-bold">Committed to Goodness.</span>
              </p>
              <div className="w-40 sm:w-56 lg:w-64 h-[4px] bg-gradient-to-r from-[#e5b343] to-transparent rounded-full mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story + Mission / Vision / Values */}
      <section className="relative w-full py-10 md:py-12 px-6 sm:px-10 lg:px-14 xl:px-20 bg-[#faf3e5] overflow-hidden">
        {/* Subtle decorative leaf watermark */}
        <img
          src="/images/about-us/our-story-bg-leaf.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute left-[13%] top-[160px] w-[520px] opacity-80 object-contain"
        />

        <div className="max-w-[1440px] mx-auto relative z-10">
          {/* Our Story Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-8 md:mb-10">
            <div className="lg:col-span-5 max-w-lg">
              <h2
                className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#384401] mb-2"
                style={{ fontFamily: "'Poetsen One', sans-serif" }}
              >
                Our Story
              </h2>
              <div className="w-36 h-[4px] bg-gradient-to-r from-[#e5b343] to-transparent rounded-full mb-5" />
              <p className="font-jakarta text-sm sm:text-base font-medium text-[#2c1f14] leading-relaxed">
                Made in Village was born from a simple belief &ndash; to bring the authentic taste
                and purity of traditional, village-grown foods to modern homes. We work closely
                with local farmers, follow time-tested methods, and ensure every product retains
                its natural goodness.
              </p>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <img
                src="/images/about-us/our-story-image.webp"
                alt="Traditional stone grinding in our village"
                className="w-full max-w-[780px] h-auto object-contain"
              />
            </div>
          </div>

          {/* Mission | Vision | Values Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#c9bca4] pt-2">
            {PILLARS.map(({ title, description, icon }) => (
              <div
                key={title}
                className="flex items-center gap-4 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="w-14 h-14 rounded-full bg-[#f5e7b8] text-[#2f3b0c] flex items-center justify-center shrink-0">
                  <Icon icon={icon} className="w-7 h-7" />
                </div>
                <div>
                  <h3
                    className="text-2xl sm:text-[28px] font-bold text-[#3d2314] mb-1 leading-tight"
                    style={{ fontFamily: "'Poetsen One', sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p className="font-jakarta text-xs sm:text-sm font-medium text-[#3d352e] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Made in Village? */}
      <section className="relative z-10 w-full bg-white pt-8 md:pt-12 pb-2 lg:-mb-20 xl:-mb-28 overflow-visible">
        <div className="max-w-[1400px] mx-auto w-full px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Grain leaf artwork */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <img
              src="/images/about-us/why-choose-image.webp"
              alt="Fresh organic grains held in farmer's hands"
              className="w-full max-w-[520px] lg:max-w-[560px] h-auto object-contain"
            />
          </div>

          {/* Right: Heading + 5 Features */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-[#3d2314] leading-tight"
              style={{ fontFamily: "'Poetsen One', sans-serif" }}
            >
              Why Choose Made in Village?
            </h2>
            <div className="w-40 h-[4px] bg-gradient-to-r from-[#e5b343] to-transparent rounded-full mt-3 mb-9 mx-auto lg:mx-0" />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-0 md:divide-x md:divide-[#c9bca4]">
              {WHY_CHOOSE.map(({ label, icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center px-3"
                >
                  <div className="w-16 h-16 rounded-full bg-[#f5e7b8] text-[#2f3b0c] flex items-center justify-center mb-3.5">
                    <Icon icon={icon} className="w-8 h-8" />
                  </div>
                  <span className="font-jakarta text-sm sm:text-[15px] font-bold text-[#1f160e] whitespace-pre-line leading-snug">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
