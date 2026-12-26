'use client';

import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MaltBannerSection() {
  const router = useRouter();

  return (
    <section className="w-full bg-[#fefdfd] pt-6 pb-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1220px] mx-auto relative min-h-[250px] md:min-h-[290px] lg:min-h-[330px] flex items-center rounded-[22px] md:rounded-[28px] overflow-hidden shadow-sm bg-[#faf1e5]">
        {/* Right-side Illustration (no stretching/squeezing, soft left mask blend) */}
        <img
          src="/images/malt-banner-right.webp"
          alt="Kids Junior Health Mix"
          className="pointer-events-none select-none hidden md:block absolute right-0 bottom-0 h-full w-auto max-w-[68%] object-contain object-right-bottom z-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 22%)',
            maskImage: 'linear-gradient(to right, transparent 0%, black 22%)',
          }}
        />

        {/* Soft fade on the left edge of the image into cream background */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-[#faf1e5] via-[#faf1e5]/85 to-transparent pointer-events-none z-10" />

        {/* Left Content */}
        <div className="relative z-20 w-full py-6 md:py-8 px-8 sm:px-12 md:px-14 lg:px-16">
          <div className="max-w-md md:max-w-lg flex flex-col items-start text-left">
            {/* Label Badge */}
            <div
              className="bg-[#556703]/85 text-white text-sm sm:text-base md:text-lg px-4 py-1 md:px-5 md:py-1.5 mb-3 md:mb-4 rounded-bl-[18px] rounded-tr-[18px] shadow-sm select-none"
              style={{ fontFamily: "'Midable', 'Splash', cursive" }}
            >
              Made the Traditional Way
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-[42px] lg:text-[52px] font-poetsen leading-[1.12] mb-3 md:mb-4 flex flex-col">
              <span className="text-[#374108]">Healthy Mornings</span>
              <span className="text-[#b65a3a] mt-0.5">Begin Here</span>
            </h2>

            {/* Description */}
            <p className="text-[#3E2C1C]/90 font-body text-xs sm:text-sm md:text-base mb-5 md:mb-6 max-w-sm md:max-w-md leading-relaxed font-medium">
              Discover our range of handcrafted malt products made with love, tradition and the goodness of nature.
            </p>

            {/* CTA Button */}
            <button
              onClick={() => router.push('/products')}
              className="group flex items-center gap-2.5 bg-[#2f3d01] hover:bg-[#3d5414] text-white font-jakarta font-semibold px-5 py-2.5 md:px-7 md:py-3 rounded-[6px] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 select-none cursor-pointer text-xs md:text-sm"
            >
              <span>Shop Now</span>
              <span className="flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-white rounded-full text-[#2b3c0c] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5 stroke-[3]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
