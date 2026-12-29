'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, LayoutGrid, Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { PRODUCTS } from '@/data/products-list';
import { useApp } from '@/lib/context/AppContext';
import { getVariantPrice, getVariantOriginalPrice } from '@/lib/variantPrice';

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

const CATEGORY_SUBTITLES: Record<string, string> = {
  Malt: 'Traditional Malt Drinks for Natural Energy',
  'Natural Health Mix': 'Wholesome Health Mixes for Daily Nutrition',
  'Health Mix': 'Wholesome Health Mixes for Daily Nutrition',
  Millet: 'Pure Heritage Millets for Everyday Wellness',
  Millets: 'Pure Heritage Millets for Everyday Wellness',
  'Millet Flour': 'Stone-Ground Organic Flours for Healthy Cooking',
  'Millet Flours': 'Stone-Ground Organic Flours for Healthy Cooking',
  Flour: 'Stone-Ground Organic Flours for Healthy Cooking',
  'Millet Tiffin Mix': 'Quick & Nutritious Traditional Breakfast Mixes',
  'Millet Noodles': 'Healthy Millet Noodles for the Whole Family',
  Rice: 'Naturally Grown Traditional Rice Varieties',
  'Natural Sugar': 'Unrefined Traditional Sweeteners & Jaggery',
  'Millet Cookies': 'Crunchy Baked Millet Goodness',
  Snacks: 'Wholesome Village Snacks with Zero Preservatives',
};

export default function ProductMenuSection() {
  const router = useRouter();
  const { products: dbProducts, categories: dbCategories } = useApp();
  const allProducts = useMemo(
    () => (dbProducts && dbProducts.length > 0 ? dbProducts : PRODUCTS),
    [dbProducts]
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedWeights, setSelectedWeights] = useState<Record<string, string>>({});

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allProducts.map((p) => p.category).filter(Boolean)));
    const list = cats.length ? cats : ['Malt'];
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
  }, [allProducts, dbCategories]);

  const [activeCategory, setActiveCategory] = useState<string>('Malt');
  const sidebarRef = useRef<HTMLElement>(null);
  const [sidebarInView, setSidebarInView] = useState(false);

  useEffect(() => {
    const el = sidebarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setSidebarInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredProducts = useMemo(() => {
    const list = allProducts.filter((p) => p.category === activeCategory);
    return (list.length ? list : allProducts).slice(0, 3);
  }, [activeCategory, allProducts]);

  const handleQtyChange = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleWeightChange = (productId: string, weight: string) => {
    setSelectedWeights((prev) => ({
      ...prev,
      [productId]: weight,
    }));
  };

  const activeSubtitle =
    CATEGORY_SUBTITLES[activeCategory] || 'Handpicked Traditional Goodness for Your Home';

  return (
    <section
      id="product-menu"
      className="w-full pt-10 pb-10 px-4 sm:px-6 lg:px-8 bg-[#fbf6ea] text-[#2c1f14] relative overflow-hidden"
    >
      {/* Decorative Grain Sack (Bottom Left) */}
      <img
        src="/images/product-section/grain-sack.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute left-0 bottom-0 w-48 lg:w-56 z-20 object-contain object-left-bottom"
      />

      {/* Decorative Paddy Stalk (Bottom Right) */}
      <img
        src="/images/product-section/paddy-stalk.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute right-0 bottom-0 w-44 lg:w-56 z-10 object-contain object-right-bottom"
      />

      <div className="w-full mx-auto max-w-[1260px] relative z-10">
        {/* Centered Header */}
        <div className="text-center mb-6">
          <p
            className="text-xl sm:text-2xl lg:text-[32px] text-[#462617] leading-tight mb-0"
            style={{ fontFamily: "'Midable', 'Splash', cursive" }}
          >
            Explore Our
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-[40px] font-normal text-[#384401] leading-tight"
            style={{ fontFamily: "'Poetsen One', sans-serif" }}
          >
            Village Goodness
          </h2>
          <p className="text-xs sm:text-sm text-[#5d5449] mt-1">
            Discover Healthy and Traditional Foods for Every Family.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-stretch">
          {/* Left Sidebar: Shop by Category */}
          <aside ref={sidebarRef} className="relative bg-[#fdf8ee] rounded-[20px] border border-[#eeddb9] shadow-md flex flex-col h-full overflow-hidden">
            <div className="bg-[#384401] text-white px-5 py-3.5 flex items-center gap-2.5 font-jakarta font-bold text-sm sm:text-[15px] rounded-t-[20px] shrink-0">
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span>Shop by Category</span>
            </div>

            <div className="py-3 px-2.5 flex flex-col flex-1 justify-between gap-1">
              {categories.map((cat, idx) => {
                const isActive = activeCategory === cat;
                return (
                  <div
                    key={cat}
                    style={{
                      transitionDelay: sidebarInView ? `${idx * 65}ms` : '0ms',
                    }}
                    className={`transition-all duration-600 ease-out ${
                      sidebarInView
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-14'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full h-11 flex items-center gap-4 px-3 rounded-xl text-left text-[14px] font-jakarta font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#fde7a5] text-[#2c1f14]'
                          : 'bg-transparent text-[#3d352e] hover:bg-[#faf0d7]'
                      }`}
                    >
                      <img
                        src={getCategoryIcon(cat)}
                        alt={cat}
                        className="w-9 h-9 scale-[1.45] object-contain shrink-0"
                      />
                      <span className="truncate">{cat}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Area: Active Category Header + 3 Product Cards */}
          <div className="min-w-0">
            {/* Category Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  className="text-2xl sm:text-3xl font-normal text-[#384401]"
                  style={{ fontFamily: "'Poetsen One', sans-serif" }}
                >
                  {activeCategory}
                </h3>
                <span className="hidden sm:inline-block h-6 w-px bg-[#cbbca1]" />
                <span className="text-sm text-[#4a4035] font-jakarta">
                  {activeSubtitle}
                </span>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-jakarta font-semibold text-[#2c1f14] hover:text-[#384401] border-b border-[#8e7e6f] pb-1 transition-colors self-start sm:self-auto shrink-0"
              >
                <span>View All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 3-Column Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product: any) => {
                const weights =
                  Array.isArray(product.weights) && product.weights.length
                    ? product.weights
                    : ['250g', '500g', '1kg'];
                const firstWeight =
                  typeof weights[0] === 'object' && weights[0] !== null && weights[0].weight
                    ? weights[0].weight
                    : weights[0];
                const currentWeight = selectedWeights[product.id] || firstWeight;
                const currentQty = quantities[product.id] || 1;

                const discount = product.discount || '';
                const hasDiscount = !!discount && discount !== '0%' && discount !== '0% OFF';
                const currentPrice = getVariantPrice(product.price, currentWeight, weights);
                const baseOriginalPrice =
                  product.originalPrice ||
                  (hasDiscount
                    ? Math.round(
                        product.price /
                          (1 - (parseInt(discount.replace(/[^0-9]/g, ''), 10) || 20) / 100)
                      )
                    : product.price);
                const currentOriginalPrice = getVariantOriginalPrice(
                  baseOriginalPrice,
                  currentWeight,
                  weights
                );

                const cleanW = String(currentWeight).toLowerCase().replace(/\s+/g, '');
                const matchedVariant = Array.isArray(weights)
                  ? weights.find(
                      (w: any) =>
                        typeof w === 'object' &&
                        w !== null &&
                        w.weight &&
                        String(w.weight).toLowerCase().replace(/\s+/g, '') === cleanW
                    )
                  : null;
                const currentStock =
                  matchedVariant && typeof matchedVariant.stock === 'number'
                    ? matchedVariant.stock
                    : (product as any).stock !== undefined
                    ? (product as any).stock
                    : 50;

                return (
                  <div
                    key={product.id}
                    onClick={() =>
                      router.push(
                        `/products/${product.id}?weight=${encodeURIComponent(currentWeight)}`
                      )
                    }
                    className="bg-[#FAF4E6] rounded-[22px] overflow-hidden border border-[#eeddb9] shadow-sm flex flex-col relative transition-all duration-300 hover:shadow-md cursor-pointer"
                  >
                    {/* Product Image */}
                    <div className="w-full h-[290px] sm:h-[310px] relative overflow-hidden bg-[#dfbda2]">
                      <Image
                        src="/images/products/banana-baby-malt-card.webp"
                        alt={product.name}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />

                      <div className="absolute top-3 left-0 bg-[#3a2a18] text-white text-[10px] font-jakarta font-bold pl-3.5 pr-4 py-1.5 rounded-r-full flex items-center gap-1.5 shadow-xs z-10">
                        <Star className="w-3 h-3 fill-[#f3a847] text-[#f3a847]" />
                        {product.badge || 'BEST SELLER'}
                      </div>
                    </div>

                    {/* Product Info with Torn Paper Background */}
                    <div
                      className="flex flex-col flex-grow px-4 pb-3.5 pt-20 relative z-20 -mt-20 bg-cover bg-no-repeat bg-top"
                      style={{
                        backgroundImage:
                          "url('/images/product-section/bottom-paper-texture.webp')",
                      }}
                    >
                      <span className="text-[#6d5e50] font-jakarta text-[11px] font-medium mb-0.5">
                        {product.category}
                      </span>
                      <h4 className="text-[#2c1f14] font-jakarta font-bold text-base mb-0.5">
                        {product.name}
                      </h4>
                      <p className="text-[#6d5e50] font-jakarta text-[11px] leading-snug mb-2 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < 4
                                ? 'fill-[#f3a847] text-[#f3a847]'
                                : 'fill-[#e3d7c3] text-[#e3d7c3]'
                            }`}
                          />
                        ))}
                        <span className="text-[#1a110a] font-jakarta text-xs font-bold ml-1">
                          {product.rating || 4.7}
                        </span>
                        <span className="text-[#8e7e6f] font-jakarta text-xs">
                          ({product.reviews || 128})
                        </span>
                      </div>

                      {/* Pricing */}
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="text-[#1a110a] font-jakarta font-bold text-xl">
                          ₹{currentPrice}
                        </span>
                        {hasDiscount && currentOriginalPrice > currentPrice && (
                          <>
                            <span className="text-[#8e7e6f] font-jakarta text-xs line-through">
                              ₹{currentOriginalPrice}
                            </span>
                            <span className="bg-[#e8e3d5] text-[#3e2c1c] font-jakarta text-[10px] font-bold px-1.5 py-0.5 rounded">
                              {discount}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Weight & Qty Row */}
                      <div className="flex items-center justify-between gap-2 mb-3 flex-nowrap">
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="text-[#1a110a] font-jakarta text-[11px] font-bold whitespace-nowrap shrink-0">
                            Weight:
                          </span>
                          <div className="flex items-center gap-1">
                            {weights.map((w: any) => {
                              const wName =
                                typeof w === 'object' && w !== null && w.weight
                                  ? w.weight
                                  : w;
                              const label = String(wName).replace(/\s+/g, '');
                              return (
                                <button
                                  key={wName}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleWeightChange(product.id, wName);
                                  }}
                                  className={`px-1.5 py-0.5 text-[10px] leading-tight font-jakarta font-semibold rounded-md border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                                    currentWeight === wName
                                      ? 'bg-[#ede2d3] border-[#cbb396] text-[#3e2c1c]'
                                      : 'bg-white border-[#ebdcc1] text-[#6d5e50] hover:bg-[#fcfbf9]'
                                  }`}
                                >
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-center justify-between bg-white border border-[#d2c9b4] rounded-lg h-7 px-1.5 gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQtyChange(product.id, -1);
                            }}
                            className="w-4 h-4 flex items-center justify-center text-[#3e2c1c] hover:bg-[#ebdcc1]/40 rounded cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-jakarta text-xs font-bold text-[#1a110a] min-w-[14px] text-center">
                            {currentQty}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQtyChange(product.id, 1);
                            }}
                            className="w-4 h-4 flex items-center justify-center text-[#3e2c1c] hover:bg-[#ebdcc1]/40 rounded cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 mt-auto">
                        {currentStock === 0 ? (
                          <div className="col-span-2 bg-stone-200 border border-stone-300 text-stone-500 text-center font-jakarta font-bold text-xs py-2.5 rounded-md select-none">
                            Out of Stock
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={(e) => e.stopPropagation()}
                              className="bg-[#f3b63a] hover:bg-[#e5a629] text-[#1a110a] text-xs font-jakarta font-bold py-2.5 rounded-md shadow-xs transition-colors cursor-pointer"
                            >
                              Buy Now
                            </button>
                            <button
                              type="button"
                              onClick={(e) => e.stopPropagation()}
                              className="bg-[#384401] hover:bg-[#2b3501] text-white text-xs font-jakarta font-bold py-2.5 rounded-md flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" />
                              Add to Cart
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
