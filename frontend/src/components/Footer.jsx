import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Product', href: '/products' },
    { label: 'Village Reels', href: '/#reels' },
    { label: 'Contact Us', href: '/#contact' },
  ];

  const categories = [
    { label: 'Malt', href: '/products?category=malt' },
    { label: 'Millet', href: '/products?category=millet' },
    { label: 'Millet Flour', href: '/products?category=millet-flour' },
    { label: 'Millet Tiffin Mix', href: '/products?category=millet-tiffin-mix' },
    { label: 'Millet Noodles', href: '/products?category=millet-noodles' },
    { label: 'Rice', href: '/products?category=rice' },
    { label: 'Snacks', href: '/products?category=snacks' },
  ];

  const supportLinks = [
    { label: 'Contact Information', href: '/#contact' },
    { label: 'Shipping Policy', href: '/policies/shipping-policy' },
    { label: 'Privacy Policy', href: '/policies/privacy-policy' },
    { label: 'FAQs', href: '/#faqs' },
    { label: 'Return Policy', href: '/policies/return-policy' },
    { label: 'Terms & Conditions', href: '/policies/terms-conditions' },
  ];

  const policyLinks = [
    { label: 'Privacy Policy', slug: 'privacy-policy' },
    { label: 'Terms & Conditions', slug: 'terms-conditions' },
    { label: 'Shipping Policy', slug: 'shipping-policy' },
    { label: 'Return Policy', slug: 'return-policy' },
    { label: 'Cancellation Policy', slug: 'cancellation-policy' },
    { label: 'Cookie Policy', slug: 'cookie-policy' },
    { label: 'Sitemap', slug: 'sitemap' },
  ];

  return (
    <footer
      id="contact"
      translate="no"
      className="notranslate w-full relative overflow-hidden"
    >
      {/* Top Village Scenery Banner */}
      <div className="w-full overflow-hidden leading-none">
        <img
          src="/images/footer-village-banner.webp"
          alt="Village scenery landscape"
          className="w-full h-auto block object-cover"
        />
      </div>

      <div className="w-full bg-[#779231] text-white">
      {/* Main Footer Content */}
      <div className="w-full mx-auto max-w-[92%] min-[1700px]:max-w-[85%] pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-y-0">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start lg:pr-8">
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/images/figma/logo.png"
                alt="Made in Village - for long life"
                width={210}
                height={95}
                className="h-auto w-[190px] sm:w-[210px] object-contain"
              />
            </Link>

            <p
              data-aos="fade-up"
              data-aos-delay="50"
              data-aos-duration="500"
              className="text-white/95 font-body text-sm leading-relaxed mb-5 max-w-[300px]"
            >
              Authentic South Indian Organic millets, sprouted malts, traditional tiffin mixes, and palm sweeteners crafted with love from our villages to your family table.
            </p>

            {/* Contact Info */}
            <ul
              data-aos="fade-up"
              data-aos-delay="150"
              data-aos-duration="500"
              className="flex flex-col gap-3.5 mb-6 text-sm font-body text-white/95"
            >
              <li className="flex items-center gap-2.5">
                <svg
                  className="w-5 h-5 shrink-0 text-[#c92a2a]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
                <span>123, Organic Street, Tamil Nadu -641401</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  className="w-5 h-5 shrink-0 text-[#c92a2a]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
                <a href="tel:+919875785646" className="hover:underline">
                  +91 9875785646
                </a>
              </li>
            </ul>

            {/* Social circles */}
            <div
              data-aos="zoom-in"
              data-aos-delay="250"
              data-aos-duration="450"
              className="flex items-center gap-3.5"
            >
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1877f2] hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#e1306c] hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#ff0000] hover:scale-110 transition-transform"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107C0 8.053 0 12 0 12s0 3.947.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.495 20.455 12 20.455 12 20.455s7.505 0 9.388-.511a3.002 3.002 0 0 0 2.11-2.107C24 15.947 24 12 24 12s0-3.947-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#25d366] hover:scale-110 transition-transform"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-dashed lg:border-white/50 lg:pl-10 lg:pt-6">
            <h4 className="text-[#f4c430] font-body font-bold text-sm sm:text-base tracking-wide uppercase mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3.5">
              {quickLinks.map((link, idx) => (
                <li
                  key={link.label}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  data-aos-duration="450"
                >
                  <Link
                    href={link.href}
                    className="text-white/95 font-body text-sm sm:text-[15px] hover:text-[#f4c430] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-2 lg:border-l lg:border-dashed lg:border-white/50 lg:pl-10 lg:pt-6">
            <h4 className="text-[#f4c430] font-body font-bold text-sm sm:text-base tracking-wide uppercase mb-5">
              Categories
            </h4>
            <ul className="flex flex-col gap-3.5">
              {categories.map((link, idx) => (
                <li
                  key={link.label}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  data-aos-duration="450"
                >
                  <Link
                    href={link.href}
                    className="text-white/95 font-body text-sm sm:text-[15px] hover:text-[#f4c430] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Support */}
          <div className="lg:col-span-4 lg:border-l lg:border-dashed lg:border-white/50 lg:pl-10 lg:pt-6">
            <h4 className="text-[#f4c430] font-body font-bold text-sm sm:text-base tracking-wide uppercase mb-5">
              Customer Support
            </h4>
            <ul className="flex flex-col gap-3.5">
              {supportLinks.map((link, idx) => (
                <li
                  key={link.label}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  data-aos-duration="450"
                >
                  <Link
                    href={link.href}
                    className="text-white/95 font-body text-sm sm:text-[15px] hover:text-[#f4c430] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full mx-auto max-w-[92%] min-[1700px]:max-w-[85%] border-t border-white/50 py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-body text-white/95">
          <span
            data-aos="fade-up"
            data-aos-delay="50"
            data-aos-duration="400"
            className="text-center md:text-left"
          >
            @ 2026 Organic Malt. All Rights Reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-y-2">
            {policyLinks.map((policy, idx) => (
              <span
                key={policy.slug}
                data-aos="fade-up"
                data-aos-delay={idx * 50}
                data-aos-duration="400"
                className="flex items-center"
              >
                <Link
                  href={`/policies/${policy.slug}`}
                  className="hover:text-[#f4c430] transition-colors"
                >
                  {policy.label}
                </Link>
                {idx < policyLinks.length - 1 && (
                  <span className="mx-2.5 text-white/60">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
