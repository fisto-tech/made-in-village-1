'use client';

import Image from 'next/image';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

// Helper to extract YouTube Video ID
const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i
  );
  return match ? match[1] : null;
};

// Helper to get YouTube Thumbnail
const getYouTubeThumbnail = (url) => {
  const id = getYouTubeId(url);
  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : '/images/hero-banner-banana-malt.webp';
};

const FALLBACK_STORIES = [
  {
    id: 'story-1',
    title: 'Traditional Food Preparation',
    description: 'Slow brass-vessel roasting & stone-grinding in our village kitchen',
    duration: '0:48',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'story-2',
    title: 'Our Production Process',
    description: 'Hygienic solar drying, sorting & freshness-sealed pouch packing',
    duration: '0:52',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'story-3',
    title: 'Traditional Food Preparation',
    description: 'Slow brass-vessel roasting & stone-grinding in our village kitchen',
    duration: '0:48',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'story-4',
    title: 'Our Production Process',
    description: 'Hygienic solar drying, sorting & freshness-sealed pouch packing',
    duration: '0:52',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
];

export default function GallerySection() {
  const { galleryItems } = useApp();
  const [hoveredId, setHoveredId] = useState(null);
  const [clickedId, setClickedId] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollRef = useRef(null);

  const dbYouTubeItems = galleryItems
    ? galleryItems.filter((item) => item.type === 'youtube' && item.active !== false)
    : [];

  const displayItems = dbYouTubeItems.length > 0 ? dbYouTubeItems : FALLBACK_STORIES;

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons, displayItems.length]);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="gallery"
      className="w-full bg-[#fdf2da] py-12 md:py-16 relative overflow-hidden"
    >
      {/* Centered Header */}
      <div className="w-full mb-8 text-center px-4 relative z-10">
        <p
          className="text-[#462617] text-2xl sm:text-3xl md:text-[34px] mb-1 leading-snug"
          style={{ fontFamily: "'Midable', 'Splash', cursive" }}
        >
          from soil to kitchen
        </p>
        <h2 className="font-poetsen text-[#384401] text-3xl sm:text-4xl lg:text-[48px] leading-[1.2] font-normal">
          A Taste of What We Stand For
        </h2>
        <p className="text-[#474747] font-body text-sm sm:text-base mt-2.5 max-w-2xl mx-auto">
          Every Product Has a Story. Every Ingredient Has a Purpose.
        </p>
      </div>

      {/* Slider Container */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 group/carousel">
        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          aria-label="Scroll Left"
          className="absolute left-2 lg:-left-10 xl:-left-12 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 bg-white/95 hover:bg-white text-[#2c1f14] rounded-full flex items-center justify-center shadow-lg border border-stone-200 transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white/95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          aria-label="Scroll Right"
          className="absolute right-2 lg:-right-10 xl:-right-12 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 bg-white/95 hover:bg-white text-[#2c1f14] rounded-full flex items-center justify-center shadow-lg border border-stone-200 transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white/95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex overflow-x-auto gap-6 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] py-2 px-1"
        >
          {displayItems.map((item, idx) => {
            const cardKey = item.id ?? idx;
            const videoId = getYouTubeId(item.url);
            const thumb = item.thumbnail || getYouTubeThumbnail(item.url);
            const duration = item.duration || (idx % 2 === 0 ? '0:48' : '0:52');
            const description =
              item.description ||
              'Slow brass-vessel roasting & stone-grinding in our village kitchen';
            const isPlaying = hoveredId === cardKey || clickedId === cardKey;
            const isMuted = clickedId !== cardKey;

            return (
              <div
                key={cardKey}
                onMouseEnter={() => setHoveredId(cardKey)}
                onMouseLeave={() => setHoveredId((prev) => (prev === cardKey ? null : prev))}
                onClick={() =>
                  setClickedId((prev) => (prev === cardKey ? null : cardKey))
                }
                className="group relative shrink-0 snap-start w-[80%] sm:w-[46%] lg:w-[calc(25%-18px)] min-w-[260px] aspect-[3/4] rounded-[24px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer bg-black"
              >
                {isPlaying && videoId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&modestbranding=1&rel=0&playsinline=1`}
                    className="absolute inset-0 w-full h-full border-0 z-20"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={item.title}
                  />
                ) : (
                  <>
                    {/* Full-bleed Thumbnail */}
                    <img
                      src={thumb}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Bottom Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-[11px] font-jakarta font-semibold">
                        <Play className="w-3 h-3 fill-white" />
                        {duration}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#f5c23b] text-[#2c1f14] text-[10px] font-jakarta font-extrabold tracking-wider uppercase">
                        Story
                      </span>
                    </div>

                    {/* Center Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-14 h-14 rounded-full bg-[#f5c23b] text-[#1a110a] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 fill-[#1a110a] ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom Title & Description */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 z-10 text-left">
                      <h3 className="text-white font-poetsen text-lg leading-snug mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-white/85 font-jakarta text-xs leading-relaxed line-clamp-2">
                        {description}
                      </p>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
