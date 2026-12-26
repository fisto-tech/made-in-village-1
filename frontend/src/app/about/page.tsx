'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Target,
  Eye,
  Gem,
  Leaf,
  FlaskConical,
  Wheat,
  HeartPulse,
  Sprout,
} from 'lucide-react';

const PILLARS = [
  {
    title: 'Our Mission',
    description:
      'To deliver wholesome, traditional foods that support healthy and happy living.',
    Icon: Target,
  },
  {
    title: 'Our Vision',
    description:
      'To be a trusted household brand for natural, village-inspired food products.',
    Icon: Eye,
  },
  {
    title: 'Our Values',
    description:
      'Purity, quality, sustainability, and a deep respect for our farming communities.',
    Icon: Gem,
  },
];

const WHY_CHOOSE = [
  { label: '100%\nNatural', Icon: Leaf },
  { label: 'No\nPreservatives', Icon: FlaskConical },
  { label: 'Traditional\nRecipes', Icon: Wheat },
  { label: 'Healthy &\nNutritious', Icon: HeartPulse },
  { label: 'Trusted\nQuality', Icon: Sprout },
];

export default function AboutPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#faf3e5] text-[#2c1f14]">
      <Navbar />

      {/* 1. Hero Section */}
      <section
        className="relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] flex items-center pt-16 overflow-hidden bg-[#fdf3d7]"
        style={{
          backgroundImage: "url('/images/about-us/about-us-hero-bg.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-10 lg:px-12 py-12 relative z-10">
          <div className="max-w-lg">
            <h1
              className="text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#384401] leading-tight mb-3"
              style={{ fontFamily: "'Poetsen One', sans-serif" }}
            >
              About Us
            </h1>
            <p className="font-jakarta text-lg sm:text-xl lg:text-2xl text-[#2c1f14] leading-snug">
              Rooted in Tradition,
              <br />
              <span className="font-bold">Committed to Goodness.</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Story + Mission / Vision / Values */}
      <section className="relative w-full py-14 md:py-20 px-6 sm:px-10 lg:px-12 bg-[#faf3e5] overflow-hidden">
        {/* Subtle decorative leaf watermark */}
        <img
          src="/images/about-us/our-story-bg-leaf.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute left-[28%] bottom-6 w-64 opacity-60 object-contain"
        />

        <div className="max-w-[1240px] mx-auto relative z-10">
          {/* Our Story Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-14 md:mb-16">
            <div className="max-w-lg">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#384401] mb-4"
                style={{ fontFamily: "'Poetsen One', sans-serif" }}
              >
                Our Story
              </h2>
              <p className="font-jakarta text-sm sm:text-base text-[#3d352e] leading-relaxed">
                Made in Village was born from a simple belief &ndash; to bring the authentic taste
                and purity of traditional, village-grown foods to modern homes. We work closely
                with local farmers, follow time-tested methods, and ensure every product retains
                its natural goodness.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src="/images/about-us/our-story-image.webp"
                alt="Traditional stone grinding in our village"
                className="w-full max-w-[520px] h-auto object-contain"
              />
            </div>
          </div>

          {/* Mission | Vision | Values Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#dfd1b5]">
            {PILLARS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex items-start gap-4 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="w-12 h-12 rounded-full bg-[#f4e6c3] text-[#8c5a2b] flex items-center justify-center shrink-0 mt-1">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-[#3d2314] mb-1.5"
                    style={{ fontFamily: "'Poetsen One', sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p className="font-jakarta text-xs sm:text-sm text-[#4a4035] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Made in Village? */}
      <section
        className="relative w-full min-h-[420px] md:min-h-[480px] lg:min-h-[540px] flex items-center bg-white overflow-hidden"
        style={{
          backgroundImage: "url('/images/about-us/why-choose-image.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'bottom center',
        }}
      >
        <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-10 lg:px-12 py-12 md:py-16 relative z-10">
          <div className="lg:ml-auto lg:w-[58%] text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#3d2314] leading-tight"
              style={{ fontFamily: "'Poetsen One', sans-serif" }}
            >
              Why Choose Made in Village?
            </h2>
            <div className="w-24 h-1 bg-[#d8a24a] rounded-full mt-3 mb-8 mx-auto lg:mx-0" />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-0 md:divide-x md:divide-[#e2d4ba]">
              {WHY_CHOOSE.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center px-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#f4e6c3] text-[#384401] flex items-center justify-center mb-3 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-jakarta text-xs sm:text-[13px] font-bold text-[#2c1f14] whitespace-pre-line leading-snug">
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
