'use client';

export default function HeroCarousel() {
  return (
    <section
      aria-label="Hero Banner"
      className="relative w-full h-[90vh] overflow-hidden pt-16 bg-[#fdfaf3]"
    >
      <img
        src="/images/hero-banner-banana-malt.webp"
        alt="Made in Village Banana Baby Malt"
        className="block w-full h-full object-cover object-center"
      />
    </section>
  );
}
