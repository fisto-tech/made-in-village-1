'use client';

const CERTIFICATIONS = [
  { name: 'FSSAI', src: '/images/certifications/fssai.webp' },
  { name: 'ISO 22000', src: '/images/certifications/iso.webp' },
  { name: 'USDA Organic', src: '/images/certifications/usda-organic.webp' },
  { name: 'APEDA', src: '/images/certifications/apeda.webp' },
  { name: 'Halal', src: '/images/certifications/halal.webp' },
  { name: 'GMP Certified', src: '/images/certifications/gmp.webp' },
  { name: '100% Natural', src: '/images/certifications/leaf.webp' },
];

export default function CertificationSection() {
  return (
    <section
      id="certifications"
      className="w-full pt-6 md:pt-8 bg-white overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-4xl font-normal text-[#3d2314] mb-10"
          style={{ fontFamily: "'Poetsen One', sans-serif" }}
        >
          Quality &amp; Certification
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12 mb-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={cert.name}
              data-aos="zoom-in"
              data-aos-delay={idx * 150}
              data-aos-duration="500"
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105"
            >
              <img
                src={cert.src}
                alt={cert.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Full-width Village Panorama Illustration */}
      <div className="w-full relative z-10">
        <img
          src="/images/certifications/village-panorama.webp"
          alt="Village farming and traditional life"
          className="block w-full h-auto object-cover object-bottom"
        />
      </div>
    </section>
  );
}
