'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, useRef, useMemo } from 'react';
import { Menu, X, ShoppingCart, User as UserIcon, Bell, ShieldCheck, CheckCheck, Trash2, Info, Package, Shield, BellOff, Search, ChevronDown, ChevronRight } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { PRODUCTS } from '@/data/products-list';
import LanguageSelector from '@/components/Language/LanguageSelector';
import gsap from 'gsap';
// import DealOfTheDayBanner from '@/components/DealOfTheDayBanner';

interface NavbarProps {
  isHero?: boolean;
  onReturnClick?: () => void;
  onSkipIntro?: () => void;
  heroPhase?: string;
  introSequence?: string;
  isPreloading?: boolean;
}

function PhaseIndicator({ phase }: { phase: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [phase]);

  const colors: Record<string, string> = {
    INTRO: '#D4AF37',
    IDLE: '#6B8E23',
    TRAVEL: '#C56C4F',
    EXPLAIN: '#8B7355',
    RETURN: '#6B8E23',
  };

  return (
    <span
      ref={ref}
      className="font-body text-[9px] tracking-[0.2em] uppercase font-semibold px-2 py-0.5 rounded-full border text-stone-900"
      style={{
        color: colors[phase] ?? '#fff',
        borderColor: `${colors[phase] ?? '#fff'}44`,
        background: `${colors[phase] ?? '#fff'}11`,
      }}
    >
      {phase}
    </span>
  );
}

const CATEGORY_ICONS: Record<string, string> = {
  malt: '/images/categories/malt.webp',
  'natural health mix': '/images/categories/nutrition-health-mix.webp',
  'nutrition health mix': '/images/categories/nutrition-health-mix.webp',
  'health mix': '/images/categories/nutrition-health-mix.webp',
  millet: '/images/categories/millet.webp',
  millets: '/images/categories/millet.webp',
  'millet flour': '/images/categories/millet-flour.webp',
  'millet flours': '/images/categories/millet-flour.webp',
  flour: '/images/categories/millet-flour.webp',
  'millet tiffin mix': '/images/categories/millet-tiffin-mix.webp',
  'millet noodles': '/images/categories/millet-noodles.webp',
  rice: '/images/categories/rice.webp',
  'natural sugar': '/images/categories/natural-sugar.webp',
  'millet cookies': '/images/categories/millet-cookies.webp',
  snacks: '/images/categories/snacks.webp',
};

function getCategoryIcon(category: string): string {
  const key = category.trim().toLowerCase();
  return CATEGORY_ICONS[key] || '/images/categories/millet.webp';
}

const getInitials = (user: any) => {
  if (!user) return '';
  if (user.name) {
    const trimmed = user.name.trim();
    const parts = trimmed.split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return trimmed.slice(0, Math.min(2, trimmed.length)).toUpperCase();
  }
  if (user.email) {
    const emailName = user.email.split('@')[0];
    return emailName.slice(0, Math.min(2, emailName.length)).toUpperCase();
  }
  if (user.mobile) {
    return user.mobile.slice(0, 2);
  }
  return 'U';
};

export default function Navbar({
  isHero = false,
  onReturnClick,
  onSkipIntro,
  heroPhase,
  introSequence,
  isPreloading = false,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showProductsMenu, setShowProductsMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSearchSuggestions(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSearchSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const {
    cartCount,
    user,
    products: dbProducts,
    categories: dbCategories,
    soundOn,
    toggleSound,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    deleteNotification
  } = useApp();

  const allProducts = useMemo(
    () => (dbProducts && dbProducts.length > 0 ? dbProducts : PRODUCTS),
    [dbProducts]
  );

  const categoryMap = useMemo(() => {
    const map: Record<string, any[]> = {};
    for (const product of allProducts) {
      const cat = product.category || 'Other';
      if (!map[cat]) map[cat] = [];
      map[cat].push(product);
    }
    return map;
  }, [allProducts]);

  const categories = useMemo(() => {
    const list = Object.keys(categoryMap);
    if (dbCategories && dbCategories.length > 0) {
      return [...list].sort((a, b) => {
        const idA = a.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        const idB = b.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        const catA = dbCategories.find((c: any) => c.id === idA || c.name === a);
        const catB = dbCategories.find((c: any) => c.id === idB || c.name === b);
        const orderA =
          catA?.display_order !== undefined
            ? catA.display_order
            : catA?.displayOrder !== undefined
            ? catA.displayOrder
            : 999;
        const orderB =
          catB?.display_order !== undefined
            ? catB.display_order
            : catB?.displayOrder !== undefined
            ? catB.displayOrder
            : 999;
        if (orderA !== orderB) return orderA - orderB;
        return a.localeCompare(b);
      });
    }
    return list;
  }, [categoryMap, dbCategories]);
  const isAdminAuth = mounted && typeof window !== 'undefined' && sessionStorage.getItem('is_admin_auth') === 'true';

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', hasDropdown: true },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/products?search=${encodeURIComponent(q)}`);
    } else {
      router.push('/products');
    }
  };

  const displayCount = mounted ? cartCount : 0;
  const isTransparent = isHero && !isScrolled && !isOpen;

  return (
    <>
      <header
        translate="no"
        className={`notranslate fixed top-0 left-0 right-0 z-[150] flex items-center justify-between gap-4 px-5 py-2.5 md:px-10 md:py-3 transition-all duration-300 ${isTransparent
            ? 'bg-black/25 backdrop-blur-xs border-b border-white/5 text-white'
            : 'bg-[#fef7f1] shadow-[-1px_2px_10px_0px_rgba(0,0,0,0.12)] text-black'
          }`}
      >
        {/* Left Side: Logo & Phase Indicator */}
        <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center cursor-pointer select-none"
          onClick={(e) => {
            if (isHero) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              if (onReturnClick) onReturnClick();
            }
          }}
        >
          <img
            src="/images/figma/logo.png"
            alt="Village Made"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Divider after Logo */}
      <div className="hidden lg:block h-9 w-[1px] bg-black/40 shrink-0" />

      {/* Center: Brand Navigation Items */}
      <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] font-body font-bold tracking-normal">
        {navLinks.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
          const linkClassName = isActive
            ? 'inline-flex items-center gap-1 bg-[#f7c331] text-black px-5 py-1.5 rounded-[23px] font-bold transition-all duration-200 whitespace-nowrap'
            : `inline-flex items-center gap-1 transition-all duration-200 py-1.5 whitespace-nowrap ${isTransparent
                ? 'text-white/90 hover:text-white'
                : 'text-black hover:text-[#4f5a30]'
              }`;

          if (item.hasDropdown) {
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  setShowProductsMenu(true);
                  if (!activeCategory && categories.length > 0) {
                    setActiveCategory(categories[0]);
                  }
                }}
                onMouseLeave={() => {
                  setShowProductsMenu(false);
                  setActiveCategory(null);
                }}
              >
                <Link href={item.href} className={linkClassName}>
                  <span>{item.label}</span>
                  <ChevronDown className={`w-4 h-4 opacity-70 transition-transform duration-200 ${showProductsMenu ? 'rotate-180' : ''}`} />
                </Link>

                {showProductsMenu && (
                  <div className="absolute left-0 top-full pt-3 z-[200]">
                    <div className="flex items-stretch bg-[#fef7f1] border border-[#eeddb9] rounded-2xl shadow-[0_18px_48px_rgba(44,31,20,0.14)] overflow-hidden min-w-[240px]">
                      {/* Categories Column */}
                      <div className="w-[248px] py-2.5 px-2 flex flex-col gap-0.5 shrink-0">
                        <Link
                          href="/products"
                          onClick={() => setShowProductsMenu(false)}
                          className="flex items-center justify-between px-3.5 py-2 text-[11px] uppercase tracking-wider font-bold text-[#384401] hover:bg-[#f7c331]/25 rounded-lg transition-colors border-b border-[#eeddb9]/60 mb-1"
                        >
                          <span>All Products</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                        </Link>
                        {categories.map((cat) => {
                          const isHovered = activeCategory === cat;
                          return (
                            <div
                              key={cat}
                              onMouseEnter={() => setActiveCategory(cat)}
                              className={`flex items-center justify-between px-3 py-1.5 text-[13.5px] font-semibold rounded-lg cursor-pointer transition-colors ${
                                isHovered
                                  ? 'bg-[#f7c331]/30 text-[#384401]'
                                  : 'text-stone-800 hover:bg-[#f7c331]/15'
                              }`}
                            >
                              <Link
                                href={`/products?category=${encodeURIComponent(cat)}`}
                                onClick={() => setShowProductsMenu(false)}
                                className="flex-1 flex items-center gap-2.5 min-w-0"
                              >
                                <img
                                  src={getCategoryIcon(cat)}
                                  alt=""
                                  className="w-7 h-7 object-contain shrink-0"
                                />
                                <span className="truncate">{cat}</span>
                              </Link>
                              <ChevronRight className={`w-3.5 h-3.5 shrink-0 ml-2 transition-transform duration-150 ${isHovered ? 'translate-x-0.5 text-[#384401]' : 'opacity-40'}`} />
                            </div>
                          );
                        })}
                      </div>

                      {/* Sub-dropdown: Products in Hovered Category */}
                      {activeCategory && categoryMap[activeCategory] && (
                        <div
                          data-lenis-prevent
                          onWheel={(e) => e.stopPropagation()}
                          className="w-[380px] py-3 px-3 border-l border-[#eeddb9]/60 bg-white flex flex-col max-h-[460px] overflow-y-auto overscroll-contain"
                        >
                          <div className="flex items-center justify-between px-3 pb-2.5 mb-2 border-b border-[#eeddb9]/50">
                            <span className="text-xs uppercase tracking-wider font-bold text-[#384401]">
                              {activeCategory}
                            </span>
                            <Link
                              href={`/products?category=${encodeURIComponent(activeCategory)}`}
                              onClick={() => setShowProductsMenu(false)}
                              className="text-[11px] font-semibold text-[#b65a3a] hover:underline whitespace-nowrap"
                            >
                              View all ({categoryMap[activeCategory].length})
                            </Link>
                          </div>
                          <div className="flex flex-col gap-0.5 flex-1">
                            {categoryMap[activeCategory].map((prod) => (
                              <Link
                                key={prod.id}
                                href={`/products/${prod.id}`}
                                onClick={() => setShowProductsMenu(false)}
                                className="flex items-center justify-between gap-3 px-3 py-2 text-[13.5px] font-medium text-stone-700 hover:bg-[#fef7f1] hover:text-[#384401] rounded-lg transition-colors"
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={prod.image || '/images/products/banana-baby-malt-card.webp'}
                                    alt={prod.name}
                                    className="w-8 h-8 rounded-md object-cover border border-[#eeddb9]/60 bg-[#FAF4E6] shrink-0"
                                  />
                                  <span className="capitalize leading-snug">
                                    {prod.name.toLowerCase()}
                                  </span>
                                </span>
                                <span className="text-[11px] font-medium text-stone-400 shrink-0 whitespace-nowrap">
                                  {prod.weights && prod.weights.length > 0
                                    ? prod.weights
                                        .map((w: any) => (typeof w === 'object' && w !== null ? w.weight : w))
                                        .join(' · ')
                                    : '250g · 500g · 1kg'}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link key={item.label} href={item.href} className={linkClassName}>
              <span>{item.label}</span>
              {item.hasDropdown && <ChevronDown className="w-4 h-4 opacity-70" />}
            </Link>
          );
        })}
      </nav>

      {/* Search Bar (Desktop) */}
      <div ref={searchContainerRef} className="hidden lg:block relative w-[260px] xl:w-[320px] shrink-0">
        <form
          onSubmit={(e) => {
            setShowSearchSuggestions(false);
            handleSearchSubmit(e);
          }}
          className="flex items-center gap-2.5 bg-white border border-black/25 rounded-full px-4 py-2 w-full focus-within:border-[#f7c331] transition-colors"
        >
          <Search className="w-4 h-4 text-stone-500 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchSuggestions(true);
            }}
            onFocus={() => {
              if (searchQuery.trim().length > 0) {
                setShowSearchSuggestions(true);
              }
            }}
            placeholder="Search for products..."
            aria-label="Search for products"
            className="w-full bg-transparent text-sm text-black placeholder:text-stone-400 focus:outline-none font-normal"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setShowSearchSuggestions(false);
              }}
              aria-label="Clear search"
              className="text-stone-400 hover:text-stone-700 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {showSearchSuggestions && searchQuery.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#eeddb9] rounded-2xl shadow-2xl overflow-hidden z-[210]">
            {searchSuggestions.length > 0 ? (
              <div
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                className="flex flex-col max-h-[360px] overflow-y-auto overscroll-contain py-1.5"
              >
                {searchSuggestions.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onClick={() => {
                      setShowSearchSuggestions(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#fef7f1] transition-colors border-b border-stone-100 last:border-b-0"
                  >
                    <img
                      src={product.image || '/images/products/banana-baby-malt-card.webp'}
                      alt={product.name}
                      className="w-10 h-10 rounded-lg object-cover border border-[#eeddb9]/60 bg-[#FAF4E6] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-stone-900 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-stone-500 truncate">
                        {product.category}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#384401] shrink-0">
                      ₹{product.price}
                    </span>
                  </Link>
                ))}
                <Link
                  href={`/products?search=${encodeURIComponent(searchQuery.trim())}`}
                  onClick={() => setShowSearchSuggestions(false)}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#384401] bg-[#fef7f1] hover:bg-[#f7c331]/25 transition-colors border-t border-[#eeddb9]/60"
                >
                  <span>View all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="px-4 py-4 text-center text-sm text-stone-500">
                No products found for &ldquo;{searchQuery.trim()}&rdquo;
              </div>
            )}
          </div>
        )}
      </div>

      {/* Divider before Right Icons */}
      <div className="hidden lg:block h-9 w-[1px] bg-black/40 shrink-0" />

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Skip Intro (Desktop Homepage Only) */}
        {isHero && heroPhase === 'INTRO' && introSequence !== 'EXPLANATION_CLIP' && !isPreloading && onSkipIntro && (
          <button
            onClick={onSkipIntro}
            className={`hidden lg:flex px-4 py-1.5 rounded-full border text-xs font-semibold tracking-wider transition-all cursor-pointer font-body items-center gap-1.5 shadow-sm ${isTransparent
                ? 'border-white/20 bg-black/45 text-white hover:bg-white/15'
                : 'border-[#eeddb9] bg-[#fcf9f2] text-[#3d2b1f] hover:bg-[#ebdcc1]'
              }`}
          >
            Skip Intro
          </button>
        )}

        <div className="hidden lg:flex items-center gap-2">
          {/* Language Selector */}
          {/*<LanguageSelector scrolled={!isTransparent} />*/}

          {/* Sound Toggle (Homepage Only) */}
          {isHero && (
            <button
              onClick={toggleSound}
              className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-300 text-sm cursor-pointer shadow-xs ${isTransparent
                  ? 'border-white/20 bg-black/40 text-white/95 hover:bg-white/10'
                  : 'border-[#eeddb9] bg-[#fcf9f2] text-[#3d2b1f] hover:bg-[#ebdcc1]'
                }`}
              aria-label={soundOn ? 'Mute' : 'Unmute'}
              title={soundOn ? 'Mute' : 'Unmute'}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>
          )}

          {/* Admin Control Button if user is admin */}
         {/* {mounted && user?.role === 'admin' && isAdminAuth && (
            <Link
              href="/admin"
              className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-300 text-sm cursor-pointer shadow-xs ${isTransparent
                  ? 'border-white/20 bg-black/40 text-white/95 hover:bg-white/10'
                  : 'border-[#eeddb9] bg-[#FAF4E6] text-[#384401] hover:bg-[#384401] hover:text-white'
                }`}
              aria-label="Admin Control panel"
              title="Admin Control Panel"
            >
              <ShieldCheck className="w-4.5 h-4.5" />
            </Link>
          )}*/}

          {/* User Account Button (Desktop) */}
          <Link
            href={mounted && user ? "/account" : "/login"}
            className="w-9 h-9 flex items-center justify-center rounded-full text-black hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="User Account"
          >
            <UserIcon className="w-6 h-6 stroke-[1.75]" />
          </Link>
        </div>

        {/* Notifications Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 flex items-center justify-center rounded-full text-black hover:bg-black/5 transition-colors cursor-pointer relative"
            aria-label="View Notifications"
          >
            <Bell className="w-6 h-6 stroke-[1.75]" />
            <span className="absolute top-1.5 right-1.5 bg-[#ef4444] rounded-full w-2 h-2 border border-[#fef7f1]"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-90 bg-[#FAF6EB]/95 backdrop-blur-md border border-[#eeddb9] rounded-2xl shadow-xl p-3.5 z-50 animate-scale-up text-left select-none max-h-[500px] flex flex-col">
              <div className="flex items-center justify-between border-b border-[#eeddb9]/40 pb-2 mb-2 font-jakarta shrink-0">
                <div>
                  <span className="text-[13px] font-black text-stone-900 uppercase tracking-widest block">
                    Notifications
                  </span>
                  {mounted && user?.notifications && user.notifications.filter(n => !n.read).length > 0 && (
                    <span className="text-[11px] text-[#C56C4F] font-bold">
                      {user.notifications.filter(n => !n.read).length} unread
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {mounted && user?.notifications && user.notifications.some(n => !n.read) && (
                    <button
                      onClick={() => markAllNotificationsAsRead()}
                      className="text-[11px] font-bold text-[#4f5a30] hover:text-[#384401] cursor-pointer flex items-center gap-1 hover:underline animate-fade-in"
                      title="Mark all as read"
                    >
                      <CheckCheck className="w-3 h-3" /> Mark all read
                    </button>
                  )}
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-[11px] font-black text-stone-600 hover:text-stone-900 cursor-pointer uppercase tracking-wider"
                  >
                    Close
                  </button>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-1.5 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-stone-250">
                {!mounted || !user?.notifications || user.notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                    <BellOff className="w-8 h-8 text-stone-400/80" />
                    <div className="text-stone-500 text-xs font-jakarta font-semibold">
                      No notifications yet.
                    </div>
                  </div>
                ) : (
                  user.notifications.map((notif) => {
                    const match = notif.message.match(/VM-[A-Za-z0-9]+/);
                    const targetUrl = match ? `/orders/${match[0]}` : '/account';

                    // Pick icons based on content
                    let notifIcon = <Info className="w-4 h-4 text-stone-655" />;
                    if (notif.title.toLowerCase().includes('order') || notif.message.toLowerCase().includes('order') || notif.message.toLowerCase().includes('dispatch')) {
                      notifIcon = <Package className="w-4 h-4 text-[#C56C4F]" />;
                    } else if (notif.title.toLowerCase().includes('profile') || notif.title.toLowerCase().includes('security') || notif.title.toLowerCase().includes('address')) {
                      notifIcon = <ShieldCheck className="w-4 h-4 text-emerald-700" />;
                    }

                    return (
                      <div
                        key={notif.id}
                        onClick={() => {
                          if (!notif.read) markNotificationAsRead(notif.id);
                        }}
                        className={`flex gap-3 p-3 rounded-xl transition-all font-jakarta border border-transparent hover:border-[#eeddb9]/45 hover:shadow-xs group cursor-pointer relative ${
                          !notif.read ? 'bg-amber-50/70 shadow-3xs' : 'bg-transparent hover:bg-stone-100/35'
                        }`}
                      >
                        <div className="shrink-0 mt-0.5">
                          {notifIcon}
                        </div>
                        <div className="flex-1 flex flex-col gap-0.5 min-w-0 pr-4">
                          <div className="flex justify-between items-start gap-1.5">
                            <span className={`text-stone-900 text-[12.5px] truncate font-jakarta ${notif.read ? 'font-semibold' : 'font-extrabold'}`}>
                              {notif.title}
                            </span>
                            <span className="text-[10px] text-stone-500 font-medium shrink-0">{notif.date}</span>
                          </div>
                          <p className="text-stone-750 text-[11.5px] leading-relaxed font-medium break-words">
                            {notif.message}
                          </p>
                          <div className="flex items-center gap-3 mt-1 shrink-0">
                            <Link
                              href={targetUrl}
                              onClick={() => setShowNotifications(false)}
                              className="text-[11px] font-bold text-[#4f5a30] hover:text-[#384401] hover:underline"
                            >
                              {match ? 'Manage Order →' : 'View Account →'}
                            </Link>
                          </div>
                        </div>

                        {/* Unread indicator / Delete button */}
                        <div className="absolute right-2.5 top-3 flex flex-col items-center gap-2">
                          {!notif.read && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C56C4F]" />
                          )}
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              deleteNotification(notif.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 text-stone-400 hover:text-red-600 rounded transition-all cursor-pointer"
                            title="Delete Notification"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Cart Button */}
        <Link
          href="/cart"
          className="relative w-9 h-9 flex items-center justify-center rounded-full text-black hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Shopping Cart"
        >
          <ShoppingCart className="w-6 h-6 stroke-[1.75]" />
          <span className="absolute -top-0.5 -right-0.5 bg-[#f7c331] text-black text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center leading-none">
            {displayCount}
          </span>
        </Link>

         {/*User Account Button (Mobile) - ONLY RENDER IF NOT ADMIN */}
        {/*{mounted && (!user || user.role !== 'admin' || !isAdminAuth) && (
          <Link
            href={mounted && user ? "/account" : "/login"}
            className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-300 text-xs font-bold font-jakarta cursor-pointer shadow-xs ${
              mounted && user
                ? isTransparent
                  ? 'border-[#C56C4F]/30 bg-[#C56C4F] text-white hover:bg-[#C56C4F]/80'
                  : 'border-[#eeddb9] bg-[#4f5a30] text-[#fcf9f2] hover:bg-[#384401]'
                : isTransparent
                  ? 'border-white/20 bg-black/40 text-white/95 hover:bg-white/10'
                  : 'p-2 hover:bg-stone-200/50 text-[#3d2b1f]'
            }`}
            aria-label="User Account"
          >
            {mounted && user ? (
              <span>{getInitials(user)}</span>
            ) : (
              <UserIcon className="w-4.5 h-4.5" />
            )}
          </Link>
        )}*/}

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-300 text-sm cursor-pointer shadow-xs ${isTransparent
                ? 'border-white/20 bg-black/40 text-white/95 hover:bg-white/10'
                : 'p-1.5 hover:bg-stone-100 text-[#3d2b1f]'
              }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#fcf9f2] border-b border-[#eeddb9]/60 shadow-xl flex flex-col p-6 gap-4 z-50 lg:hidden animate-fade-in text-stone-900 text-left">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-[#3d2b1f] font-body text-sm font-semibold tracking-wider uppercase hover:text-[#4f5a30] py-2 border-b border-stone-200/50"
            >
              {item.label}
            </Link>
          ))}
          {/* Mobile Profile/Login Link */}
          {/*{mounted && user?.role === 'admin' && isAdminAuth ? (
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="text-[#384401] font-body text-sm font-bold tracking-wider uppercase py-2 border-b border-stone-200/50 flex items-center gap-2"
            >
              <ShieldCheck className="w-4.5 h-4.5" />
              Admin Panel
            </Link>
          ) : (
            <Link
              href={mounted && user ? "/account" : "/login"}
              onClick={() => setIsOpen(false)}
              className="text-[#C56C4F] font-body text-sm font-bold tracking-wider uppercase hover:text-[#4f5a30] py-2 border-b border-stone-200/50 flex items-center gap-2"
            >
              {mounted && user ? (
                <span className="w-5 h-5 rounded-full bg-[#4f5a30] text-[#fcf9f2] flex items-center justify-center text-[10px] font-bold font-jakarta border border-[#eeddb9]">
                  {getInitials(user)}
                </span>
              ) : (
                <UserIcon className="w-4.5 h-4.5" />
              )}
              {mounted && user ? "My Account" : "Login / Register"}
            </Link>
          )}*/}
        </div>
      )}
    </header>
    {/*<DealOfTheDayBanner isPreloading={isPreloading} />*/}
    </>
  );
}
