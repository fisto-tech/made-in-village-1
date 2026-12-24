'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, LayoutGrid, Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { PRODUCTS } from '@/data/products-list';
import { getVariantPrice, getVariantOriginalPrice } from '@/lib/variantPrice';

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
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedWeights, setSelectedWeights] = useState<Record<string, string>>({});

  const categories = useMemo(() => {
    const cats = Array.from(new Set(PRODUCTS.map((p) => p.category).filter(Boolean)));
    return cats.length ? cats : ['Malt'];
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>(
    categories.includes('Malt') ? 'Malt' : categories[0]
  );

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => p.category === activeCategory);
    return (list.length ? list : PRODUCTS).slice(0, 3);
  }, [activeCategory]);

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
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#fbf6ea] text-[#2c1f14] relative overflow-hidden"
    >
      <div className="w-full mx-auto max-w-[92%] xl:max-w-[85%] relative z-10">
        {/* Centered Header */}
        <div className="text-center mb-12">
          <p className="text-lg sm:text-xl font-bold italic text-[#2c1f14] mb-1">
            Explore Our
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#384401] leading-tight"
            style={{ fontFamily: "'Poetsen One', sans-serif" }}
          >
            Village Goodness
          </h2>
          <p className="text-sm sm:text-base text-[#5d5449] mt-2">
            Discover Healthy and Traditional Foods for Every Family.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          {/* Left Sidebar: Shop by Category */}
          <aside className="bg-white rounded-[20px] overflow-hidden border border-[#eeddb9] shadow-sm">
            <div className="bg-[#384401] text-white px-5 py-4 flex items-center gap-2.5 font-jakarta font-bold text-sm sm:text-base">
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span>Shop by Category</span>
            </div>

            <div className="divide-y divide-[#f3ead6]">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full flex items-center gap-3 px-5 py-3.5 text-left text-sm font-jakarta font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#fde7a5] text-[#2c1f14]'
                        : 'bg-white text-[#463a2e] hover:bg-[#faf4e6]'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0 bg-[#384401]/70" />
                    <span className="truncate">{cat}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Area: Active Category Header + 3 Product Cards */}
          <div className="min-w-0">
            {/* Category Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7 pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  className="text-2xl sm:text-3xl font-bold text-[#384401]"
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

                return (
                  <div
                    key={product.id}
                    onClick={() => router.push(`/products/${product.id}`)}
                    className="bg-[#FAF4E6] rounded-[22px] overflow-hidden border border-[#eeddb9] shadow-sm flex flex-col relative transition-all duration-300 hover:shadow-md cursor-pointer"
                  >
                    {/* Product Image */}
                    <div className="w-full h-[220px] sm:h-[230px] relative overflow-hidden bg-[#e8ccb2]">
                      <Image
                        src="/images/hero-banner-banana-malt.webp"
                        alt={product.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />

                      <div className="absolute top-3 left-0 bg-[#3a2a18] text-white text-[10px] font-jakarta font-bold pl-3.5 pr-4 py-1.5 rounded-r-full flex items-center gap-1.5 shadow-xs z-10">
                        <Star className="w-3 h-3 fill-[#f3a847] text-[#f3a847]" />
                        {product.badge || 'BEST SELLER'}
                      </div>
                    </div>

                    {/* Product Info with Torn Paper Background */}
                    <div
                      className="flex flex-col flex-grow px-4 pb-4 pt-9 relative z-20 -mt-8 bg-cover bg-no-repeat bg-top"
                      style={{
                        backgroundImage:
                          "url('/images/product-section/bottom-paper-texture.webp')",
                      }}
                    >
                      <span className="text-[#6d5e50] font-jakarta text-[11px] font-medium mb-0.5">
                        {product.category}
                      </span>
                      <h4 className="text-[#2c1f14] font-jakarta font-bold text-base mb-1">
                        {product.name}
                      </h4>
                      <p className="text-[#6d5e50] font-jakarta text-[11px] leading-snug mb-2.5 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2.5">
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
                      <div className="flex items-center gap-2 mb-3">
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
                      <div className="flex items-center justify-between gap-1.5 mb-3.5">
                        <div className="flex items-center gap-1">
                          <span className="text-[#1a110a] font-jakarta text-[11px] font-bold mr-0.5">
                            Weight:
                          </span>
                          <div className="flex gap-1">
                            {weights.map((w: any) => {
                              const wName =
                                typeof w === 'object' && w !== null && w.weight
                                  ? w.weight
                                  : w;
                              return (
                                <button
                                  key={wName}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleWeightChange(product.id, wName);
                                  }}
                                  className={`px-1.5 py-0.5 text-[10px] font-jakarta font-semibold rounded border transition-all cursor-pointer ${
                                    currentWeight === wName
                                      ? 'bg-[#ede2d3] border-[#cbb396] text-[#3e2c1c]'
                                      : 'bg-white border-[#ebdcc1] text-[#6d5e50] hover:bg-[#fcfbf9]'
                                  }`}
                                >
                                  {wName}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-center bg-white border border-[#d2c9b4] rounded h-6 px-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQtyChange(product.id, -1);
                            }}
                            className="w-4 h-4 flex items-center justify-center text-[#3e2c1c] hover:bg-[#ebdcc1]/40 rounded cursor-pointer"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="font-jakarta text-[11px] font-bold text-[#1a110a] mx-1.5">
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
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 mt-auto">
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
