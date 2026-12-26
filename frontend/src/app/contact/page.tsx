'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  MapPin,
  PhoneCall,
  Mail,
  User,
  Phone,
  MessageSquare,
  Pencil,
  CheckCircle2,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        enquiryType: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white text-[#3E2C1C]">
      <Navbar />

      {/* Hero Banner Section */}
      <section className="relative w-full pt-14 md:pt-16 overflow-hidden">
        <img
          src="/images/contact-hero-banner.webp"
          alt="Village farming landscape"
          className="w-full h-auto block min-h-[260px] max-h-[540px] lg:max-h-[600px] xl:max-h-[680px] object-cover object-bottom"
        />
        <div className="absolute inset-0 pt-14 md:pt-16 z-10 flex items-start">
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
                className="text-4xl sm:text-6xl lg:text-[84px] xl:text-[96px] font-bold text-[#3c4d14] leading-[1.05] tracking-tight mb-2 sm:mb-3"
                style={{ fontFamily: "'Poetsen One', sans-serif" }}
              >
                Contact Us
              </h1>
              <p className="text-stone-950 font-body font-bold text-base sm:text-xl lg:text-[26px] mb-1.5 sm:mb-2">
                We&apos;d love to hear from you!
              </p>
              <p className="text-stone-950 font-body font-semibold text-xs sm:text-base lg:text-lg leading-relaxed">
                Have a question about our products, orders, or partnership?
                <br className="hidden sm:block" /> Get in touch with us - our team is here to help.
              </p>
              <div className="w-40 sm:w-56 lg:w-64 h-[4px] bg-gradient-to-r from-[#e5b343] to-transparent rounded-full mt-2.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="relative bg-white pt-10 sm:pt-14 md:pt-16 pb-6 sm:pb-8 lg:pb-0 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
          {/* Left Column: Get in Touch */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold font-poetsen text-[#3c4d14] mb-8">
              Get in Touch
            </h2>

            <div className="space-y-6">
              {/* Our Address */}
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-full bg-[#e6e8b8] flex items-center justify-center shrink-0 text-[#3c4d14]">
                  <MapPin className="w-6 h-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-poetsen text-[#5c2c16] mb-1">
                    Our Address
                  </h3>
                  <p className="text-stone-800 font-body font-semibold text-sm sm:text-[15px] leading-relaxed">
                    123, Organic Street,
                    <br />
                    Tamil Nadu - 641401, India
                  </p>
                </div>
              </div>

              {/* Call Us */}
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-full bg-[#e6e8b8] flex items-center justify-center shrink-0 text-[#3c4d14]">
                  <PhoneCall className="w-5 h-5" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-poetsen text-[#5c2c16] mb-1">
                    Call US
                  </h3>
                  <a
                    href="tel:+919875785646"
                    className="text-stone-800 font-body font-semibold text-sm sm:text-[15px] hover:text-[#3c4d14] transition-colors"
                  >
                    +91 98757 85646
                  </a>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-full bg-[#e6e8b8] flex items-center justify-center shrink-0 text-[#3c4d14]">
                  <Mail className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-poetsen text-[#5c2c16] mb-1">
                    Email Us
                  </h3>
                  <a
                    href="mailto:ferrywellfoods@gmail.com"
                    className="text-stone-800 font-body font-semibold text-sm sm:text-[15px] hover:text-[#3c4d14] transition-colors"
                  >
                    ferrywellfoods@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Send Us a Message Card */}
          <div className="lg:col-span-7 bg-[#faecd9] rounded-2xl p-6 sm:p-8 md:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.08)] relative z-20 lg:-mb-24 xl:-mb-28">
            <h2 className="text-2xl sm:text-3xl font-bold font-poetsen text-[#3c4d14] mb-6">
              Send Us a Message
            </h2>

            {submitStatus === 'success' ? (
              <div className="bg-white border border-[#779231]/30 rounded-xl p-8 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className="w-12 h-12 text-[#779231]" />
                <h4 className="text-lg font-bold text-stone-900">
                  Message Sent Successfully!
                </h4>
                <p className="text-stone-600 text-sm max-w-sm">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Your Name* */}
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.8}
                    />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your Name*"
                      className="w-full bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-500 border border-stone-200/70 focus:outline-none focus:ring-2 focus:ring-[#779231]/50 focus:border-[#779231] transition-all"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.8}
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="Email Address"
                      className="w-full bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-500 border border-stone-200/70 focus:outline-none focus:ring-2 focus:ring-[#779231]/50 focus:border-[#779231] transition-all"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.8}
                    />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="Phone Number"
                      className="w-full bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-500 border border-stone-200/70 focus:outline-none focus:ring-2 focus:ring-[#779231]/50 focus:border-[#779231] transition-all"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div className="relative">
                    <MessageSquare
                      className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.8}
                    />
                    <input
                      type="text"
                      value={formData.enquiryType}
                      onChange={(e) =>
                        setFormData({ ...formData, enquiryType: e.target.value })
                      }
                      placeholder="Enquiry Type"
                      className="w-full bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-500 border border-stone-200/70 focus:outline-none focus:ring-2 focus:ring-[#779231]/50 focus:border-[#779231] transition-all"
                    />
                  </div>
                </div>

                {/* Your Message* */}
                <div className="relative">
                  <Pencil
                    className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5 pointer-events-none"
                    strokeWidth={1.8}
                  />
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Your Message*"
                    className="w-full bg-white rounded-lg pl-10 pr-4 py-3 text-sm text-stone-800 placeholder:text-stone-500 border border-stone-200/70 focus:outline-none focus:ring-2 focus:ring-[#779231]/50 focus:border-[#779231] transition-all resize-none"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#779231] hover:bg-[#5f7625] disabled:bg-stone-400 text-white font-body font-bold text-sm px-8 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
