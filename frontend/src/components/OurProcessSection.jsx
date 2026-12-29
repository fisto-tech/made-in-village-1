'use client';

import { useEffect, useRef, useState } from 'react';

const TOP_STEPS = [
  {
    number: '01',
    title: 'Organic Farming',
    description: 'Grown naturally in our fertile fields without chemicals.',
    image: '/images/process/step-01-farming.webp',
  },
  {
    number: '03',
    title: 'Traditional Stone Grinding',
    description: 'Stone-ground slowly to retain nutrients and natural taste.',
    image: '/images/process/step-03-grinding.webp',
  },
  {
    number: '05',
    title: 'Hygienic Packing',
    description: "Packed with modern hygiene for your family's health.",
    image: '/images/process/step-05-packing.webp',
  },
];

const BOTTOM_STEPS = [
  {
    number: '02',
    title: 'Hand Selection',
    description: 'Carefully handpicked grain for the best quality.',
    image: '/images/process/step-02-selection.webp',
  },
  {
    number: '04',
    title: 'Home made Preparation',
    description: 'Hygienically Prepared in small batches with love and care.',
    image: '/images/process/step-04-preparation.webp',
  },
  {
    number: '06',
    title: 'Delivered Fresh',
    description: 'Delivered fresh to your doorstep on time, every time.',
    image: '/images/process/step-06-delivery.webp',
  },
];

const ALL_STEPS = [
  TOP_STEPS[0],
  BOTTOM_STEPS[0],
  TOP_STEPS[1],
  BOTTOM_STEPS[1],
  TOP_STEPS[2],
  BOTTOM_STEPS[2],
];

const STEP_ORDER = ['01', '02', '03', '04', '05', '06'];

export default function OurProcessSection() {
  const sectionRef = useRef(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [activeStep, setActiveStep] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let startDelay;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startDelay = setTimeout(() => setHasRevealed(true), 2200);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (startDelay) clearTimeout(startDelay);
    };
  }, []);

  const currentIdxRef = useRef(0);

  useEffect(() => {
    if (!hasRevealed || hoveredStep) return;
    setActiveStep(STEP_ORDER[currentIdxRef.current]);
    const interval = setInterval(() => {
      currentIdxRef.current = (currentIdxRef.current + 1) % STEP_ORDER.length;
      setActiveStep(STEP_ORDER[currentIdxRef.current]);
    }, 1800);
    return () => clearInterval(interval);
  }, [hasRevealed, hoveredStep]);

  const handleStepEnter = (num) => {
    const idx = STEP_ORDER.indexOf(num);
    if (idx !== -1) currentIdxRef.current = idx;
    setHoveredStep(num);
    setActiveStep(num);
  };

  const handleStepLeave = (num) => {
    const idx = STEP_ORDER.indexOf(num);
    if (idx !== -1) currentIdxRef.current = (idx + 1) % STEP_ORDER.length;
    setHoveredStep(null);
  };

  const isHighlighted = (num) => (hoveredStep ? hoveredStep === num : activeStep === num);

  return (
    <section
      ref={sectionRef}
      id="our-process"
      className="w-full pt-10 pb-6 px-4 sm:px-6 lg:px-8 bg-white text-[#2c1f14] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Centered Header */}
        <div className="text-center mb-6">
          <p
            className="text-[#1a110a] text-2xl sm:text-3xl mb-1"
            style={{ fontFamily: "'Midable', 'Splash', cursive" }}
          >
            Our Process
          </p>
          <h2 className="font-poetsen text-3xl sm:text-4xl lg:text-[46px] leading-tight">
            <span className="text-[#384401]">From Our Village</span>{' '}
            <span className="text-[#b85a3a]">to Your Home</span>
          </h2>
          <p className="text-[#5d5449] font-jakarta text-sm sm:text-base mt-2">
            Crafted with tradition. Delivered with care.
          </p>
        </div>

        {/* Desktop Horizontal Staggered Timeline */}
        <div id="our-process-timeline" className="hidden lg:block">
          {/* Top Row: 01, 03, 05 */}
          <div className="grid grid-cols-3 gap-6 items-end">
            {TOP_STEPS.map((step, idx) => {
              const highlighted = isHighlighted(step.number);
              return (
              <div
                key={step.number}
                onMouseEnter={() => handleStepEnter(step.number)}
                onMouseLeave={() => handleStepLeave(step.number)}
                className="flex flex-col items-start cursor-default"
              >
                <div
                  data-aos="zoom-in"
                  data-aos-anchor="#our-process-timeline"
                  data-aos-delay={1150 + idx * 200}
                  data-aos-duration="500"
                  className="w-full h-[195px] flex items-end justify-center mb-2"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className={`max-h-full max-w-[95%] object-contain transition-transform duration-500 ease-out ${
                      highlighted ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>
                <div className="flex items-start gap-3 w-full max-w-[330px]">
                  <div
                    data-aos="zoom-in"
                    data-aos-anchor="#our-process-timeline"
                    data-aos-delay={850 + idx * 200}
                    data-aos-duration="450"
                    className="flex flex-col items-center shrink-0"
                  >
                    <div
                      className={`w-14 h-14 rounded-full text-white font-poetsen text-[26px] flex items-center justify-center border-[3px] border-white shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-all duration-500 ${
                        highlighted ? 'bg-[#b85a3a] scale-110' : 'bg-[#384401] scale-100'
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>
                  <div
                    data-aos="fade-right"
                    data-aos-anchor="#our-process-timeline"
                    data-aos-delay={1400 + idx * 200}
                    data-aos-duration="500"
                    className="min-w-0"
                  >
                    <h3
                      className={`font-poetsen text-lg leading-snug transition-colors duration-500 ${
                        highlighted ? 'text-[#b85a3a]' : 'text-[#384401]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#474747] font-jakarta text-xs leading-relaxed mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          {/* Dashed Timeline Connector — aligned directly under circle centers */}
          <div
            data-aos="fade-right"
            data-aos-anchor="#our-process-timeline"
            data-aos-delay="0"
            data-aos-duration="800"
            className="grid grid-cols-3 gap-6 relative h-16 my-1"
          >
            {/* Horizontal dashed line */}
            <div className="absolute left-[28px] right-[calc((100%-48px)/3-134px)] top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#2c1f14]" />

            {TOP_STEPS.map((step) => (
              <div key={step.number} className="relative h-full">
                {/* Top stem from 01 / 03 / 05 circle center */}
                <div className="absolute left-[28px] -translate-x-1/2 top-0 h-1/2 flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1a110a] shrink-0" />
                  <span className="flex-1 border-l-2 border-dashed border-[#2c1f14]" />
                </div>

                {/* Bottom stem to 02 / 04 / 06 circle center */}
                <div
                  className="absolute -translate-x-1/2 bottom-0 h-1/2 flex flex-col items-center"
                  style={{ left: '134px' }}
                >
                  <span className="flex-1 border-l-2 border-dashed border-[#2c1f14]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1a110a] shrink-0" />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row: 02, 04, 06 */}
          <div className="grid grid-cols-3 gap-6 items-start">
            {BOTTOM_STEPS.map((step, idx) => {
              const highlighted = isHighlighted(step.number);
              return (
              <div
                key={step.number}
                onMouseEnter={() => handleStepEnter(step.number)}
                onMouseLeave={() => handleStepLeave(step.number)}
                className="flex flex-col items-start cursor-default"
              >
                <div className="flex items-start gap-3 w-full max-w-[330px] mb-3 pl-[106px]">
                  <div
                    data-aos="zoom-in"
                    data-aos-anchor="#our-process-timeline"
                    data-aos-delay={950 + idx * 200}
                    data-aos-duration="450"
                    className="flex flex-col items-center shrink-0"
                  >
                    <div
                      className={`w-14 h-14 rounded-full text-white font-poetsen text-[26px] flex items-center justify-center border-[3px] border-white shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-all duration-500 ${
                        highlighted ? 'bg-[#b85a3a] scale-110' : 'bg-[#384401] scale-100'
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>
                  <div
                    data-aos="fade-right"
                    data-aos-anchor="#our-process-timeline"
                    data-aos-delay={1500 + idx * 200}
                    data-aos-duration="500"
                    className="min-w-0"
                  >
                    <h3
                      className={`font-poetsen text-lg leading-snug whitespace-nowrap transition-colors duration-500 ${
                        highlighted ? 'text-[#b85a3a]' : 'text-[#384401]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#474747] font-jakarta text-xs leading-relaxed mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div
                  data-aos="zoom-in"
                  data-aos-anchor="#our-process-timeline"
                  data-aos-delay={1250 + idx * 200}
                  data-aos-duration="500"
                  className="w-full h-[195px] flex items-start justify-center"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className={`max-h-full max-w-[95%] object-contain transition-transform duration-500 ease-out ${
                      step.number === '02'
                        ? highlighted ? 'scale-[1.18] origin-top' : 'scale-110 origin-top'
                        : highlighted ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden">
          {ALL_STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center bg-[#fdfaf3] rounded-2xl p-5 border border-[#eeddb9]"
            >
              <div className="w-full h-[170px] flex items-center justify-center mb-4">
                <img
                  src={step.image}
                  alt={step.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="w-11 h-11 rounded-full bg-[#384401] text-white font-poetsen text-lg flex items-center justify-center mb-2 shadow-sm">
                {step.number}
              </div>
              <h3 className="font-poetsen text-[#384401] text-lg">{step.title}</h3>
              <p className="text-[#474747] font-jakarta text-xs leading-relaxed mt-1 max-w-[260px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
