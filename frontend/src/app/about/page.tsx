import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Sprout, HeartHandshake, Sun, Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us | Made in Village',
  description:
    'Learn about Made in Village — our rural roots, traditional small-batch preparation, and commitment to honest, chemical-free nourishment.',
};

const VALUES = [
  {
    icon: Sprout,
    title: 'Direct from Village Farms',
    description:
      'We partner directly with small-scale growers who cultivate bananas, millets, and tubers using time-tested natural methods.',
  },
  {
    icon: Sun,
    title: 'Sun-Dried & Stone-Ground',
    description:
      'Every batch is gently sun-dried and stone-ground to lock in natural micronutrients, aroma, and authentic flavor.',
  },
  {
    icon: HeartHandshake,
    title: 'Zero Shortcuts',
    description:
      'No artificial colors, no refined sugars, and no synthetic preservatives—only pure ingredients your family can trust.',
  },
  {
    icon: Award,
    title: 'Empowering Rural Families',
    description:
      'Every jar you bring home supports fair livelihoods for village women and farming communities.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f2] text-[#3d2b1f]">
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Hero Banner */}
        <section className="px-6 md:px-12 py-16 md:py-24 bg-[#FAF6EE] border-b border-[#eeddb9]/60">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#4f5a30]/10 text-[#4f5a30] text-xs font-bold uppercase tracking-[0.2em]">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-[#3d2b1f] leading-tight">
              Crafted in Villages, Made for Everyday Wellness
            </h1>
            <p className="font-body text-base md:text-lg text-[#5d5449] max-w-2xl mx-auto leading-relaxed">
              Made in Village began with a simple belief: the most nourishing foods don&apos;t come
              from factories—they come from patient hands, fertile soil, and recipes passed down
              through generations.
            </p>
          </div>
        </section>

        {/* Story Split Section */}
        <section className="px-6 md:px-12 py-16 md:py-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden border border-[#eeddb9] shadow-lg bg-white">
              <img
                src="/images/our-process.webp"
                alt="Traditional village preparation"
                className="w-full h-[380px] object-cover"
              />
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3d2b1f]">
                From Humble Kitchens to Your Table
              </h2>
              <p className="font-body text-[#5d5449] leading-relaxed">
                What started as a small family initiative to prepare clean, wholesome malts for our
                own children quickly grew into a community-driven movement. Today, we work closely
                with local farmers and village artisans to bring you nutrient-rich blends that taste
                just like home.
              </p>
              <p className="font-body text-[#5d5449] leading-relaxed">
                Whether it&apos;s our signature Banana Baby Malt or our hearty Sweet Potato Malt,
                every jar is tested for purity and packed fresh in small batches.
              </p>
              <div className="pt-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4f5a30] hover:bg-[#3f4825] text-[#fcf9f2] text-sm font-semibold tracking-wide transition-colors"
                >
                  Explore Our Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className="px-6 md:px-12 py-16 bg-[#FAF6EE] border-t border-[#eeddb9]/60">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3d2b1f]">
                What We Stand For
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-white border border-[#eeddb9]/70 shadow-sm space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#4f5a30]/10 text-[#4f5a30] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#3d2b1f]">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-[#5d5449] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

