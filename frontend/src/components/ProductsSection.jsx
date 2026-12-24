'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getVariantPrice, getVariantOriginalPrice } from '@/lib/variantPrice';
import { useApp } from '@/lib/context/AppContext';

export default function ProductsSection() {
  const router = useRouter();
  const { products: dbProducts } = useApp();
  const [quantities, setQuantities] = useState({});
  const [selectedWeights, setSelectedWeights] = useState({});
  const [activeDot, setActiveDot] = useState(0);

  const products = [
    {
      id: 'm-1',
      category: 'Malt',
      name: 'Banana Baby Malt',
      description: 'Natural energy drink made with premium banana & grains.',
      rating: 4.7,
      reviews: 128,
      price: 250,
      originalPrice: 330,
      discount: '14% OFF',
      image: '/images/hero-banner-banana-malt.webp',
      weights: ['250g', '500g', '1kg'],
      badge: 'BEST SELLER',
    },
    {
      id: 'm-2',
      category: 'Natural Health Mix',
      name: 'Kids Junior Health Mix',
      description: 'Natural energy drink made with premium banana & grains.',
      rating: 4.7,
      reviews: 128,
      price: 250,
      originalPrice: 330,
      discount: '14% OFF',
      image: '/images/hero-banner-banana-malt.webp',
      weights: ['250g', '500g', '1kg'],
      badge: 'BEST SELLER',
    },
    {
      id: 'hm-2',
      category: 'Millets',
      name: 'Finger Millet',
      description: 'Natural energy drink made with premium banana & grains.',
      rating: 4.7,
      reviews: 128,
      price: 250,
      originalPrice: 330,
      discount: '14% OFF',
      image: '/images/hero-banner-banana-malt.webp',
      weights: ['250g', '500g', '1kg'],
      badge: 'BEST SELLER',
    },
    {
      id: 'fl-1',
      category: 'Millet Flours',
      name: 'Finger Millet Flour',
      description: 'Natural energy drink made with premium banana & grains.',
      rating: 4.7,
      reviews: 128,
      price: 250,
      originalPrice: 330,
      discount: '14% OFF',
      image: '/images/hero-banner-banana-malt.webp',
      weights: ['250g', '500g', '1kg'],
      badge: 'BEST SELLER',
    },
  ];

  const displayProducts = products.map((sp) => {
    const dbProd = dbProducts?.find((p) => p.id === sp.id);
    if (dbProd) {
      return {
        ...sp,
        price: dbProd.price,
        originalPrice: dbProd.originalPrice,
        discount: dbProd.discount,
        weights: dbProd.weights || sp.weights,
        badge: dbProd.badge || sp.badge,
        stock: dbProd.stock,
      };
    }
    return sp;
  });

  const handleQtyChange = (productId, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleWeightChange = (productId, weight) => {
    setSelectedWeights((prev) => ({
      ...prev,
      [productId]: weight,
    }));
  };

  return (
    <section
      id="products"
      className="w-full pt-16 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#fbf3df]"
      style={{
        backgroundImage: "url('/images/product-section/top-selling-bg.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'bottom center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="w-full mx-auto relative z-10 max-w-[90%] sm:max-w-[90%] min-[1700px]:max-w-[80%]">
        {/* Section Heading */}
        <div className="flex items-center justify-center mb-10 reveal">
          <h2
            className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#384401] text-center"
            style={{ fontFamily: "'Poetsen One', sans-serif" }}
          >
            Top Selling Products
          </h2>
        </div>

        {/* 4-Column Product Cards */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-7 w-full">
          {displayProducts.map((product) => {
            const currentQty = quantities[product.id] || 1;
            const firstWeight =
              typeof product.weights[0] === 'object' &&
              product.weights[0] !== null &&
              product.weights[0].weight
                ? product.weights[0].weight
                : product.weights[0];
            const currentWeight = selectedWeights[product.id] || firstWeight;

            const discount = product.discount;
            const hasDiscount = !!discount && discount !== '0%' && discount !== '0% OFF';
            const displayDiscount = hasDiscount ? discount : undefined;

            const currentPrice = getVariantPrice(product.price, currentWeight, product.weights);
            const baseOriginalPrice =
              product.originalPrice ||
              (hasDiscount
                ? Math.round(
                    product.price /
                      (1 - (parseInt(discount.replace(/[^0-9]/g, '')) || 20) / 100)
                  )
                : product.price);
            const currentOriginalPrice = getVariantOriginalPrice(
              baseOriginalPrice,
              currentWeight,
              product.weights
            );

            return (
              <div
                key={product.id}
                onClick={() => router.push(`/products/${product.id}`)}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-21px)] bg-[#FAF4E6] rounded-[22px] overflow-hidden border border-[#eeddb9] shadow-sm flex flex-col relative z-20 transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                {/* Product Image */}
                <div className="w-full h-[220px] sm:h-[235px] relative overflow-hidden bg-[#e8ccb2]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />

                  {/* Best Seller Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-0 bg-[#3a2a18] text-white text-[10px] font-jakarta font-bold pl-3.5 pr-4 py-1.5 rounded-r-full flex items-center gap-1.5 shadow-xs z-10">
                      <Star className="w-3 h-3 fill-[#f3a847] text-[#f3a847]" />
                      {product.badge}
                    </div>
                  )}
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
                  <h3 className="text-[#2c1f14] font-jakarta font-bold text-base mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[#6d5e50] font-jakarta text-[11px] leading-snug mb-2.5">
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
                      {product.rating}
                    </span>
                    <span className="text-[#8e7e6f] font-jakarta text-xs">
                      ({product.reviews})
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
                          {displayDiscount}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Weight selection and Qty Row */}
                  <div className="flex items-center justify-between gap-1.5 mb-3.5">
                    <div className="flex items-center gap-1">
                      <span className="text-[#1a110a] font-jakarta text-[11px] font-bold mr-0.5">
                        Weight:
                      </span>
                      <div className="flex gap-1">
                        {product.weights.map((w) => {
                          const wName =
                            typeof w === 'object' && w !== null && w.weight
                              ? w.weight
                              : w;
                          return (
                            <button
                              key={wName}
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

                    {/* Quantity selector */}
                    <div className="flex items-center bg-white border border-[#d2c9b4] rounded h-6 px-1 shrink-0">
                      <button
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

                  {/* Actions buttons */}
                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="bg-[#f3b63a] hover:bg-[#e5a629] text-[#1a110a] text-xs font-jakarta font-bold py-2.5 rounded-md shadow-xs transition-colors cursor-pointer"
                    >
                      Buy Now
                    </button>
                    <button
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

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-12">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Page ${dot + 1}`}
              onClick={() => setActiveDot(dot)}
              className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                activeDot === dot ? 'bg-[#384401]' : 'bg-[#b8b8b8] hover:bg-[#8e8e8e]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
