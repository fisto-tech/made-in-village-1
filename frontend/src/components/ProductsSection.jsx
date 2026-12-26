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
      image: '/images/products/banana-baby-malt-card.webp',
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
      image: '/images/products/banana-baby-malt-card.webp',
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
      image: '/images/products/banana-baby-malt-card.webp',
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
      image: '/images/products/banana-baby-malt-card.webp',
      weights: ['250g', '500g', '1kg'],
      badge: 'BEST SELLER',
    },
  ];

  const displayProducts = products.map((sp) => {
    const dbProd = dbProducts?.find((p) => p.id === sp.id);
    if (dbProd) {
      return {
        ...sp,
        price: dbProd.price || sp.price,
        originalPrice: dbProd.originalPrice || sp.originalPrice,
        discount: dbProd.discount || sp.discount,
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
      className="w-full pt-20 pb-36 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#fbf3df]"
      style={{
        backgroundImage: "url('/images/product-section/top-selling-bg.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'bottom center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="w-full mx-auto relative z-10 max-w-[1360px]">
        {/* Section Heading */}
        <div className="flex items-center justify-center mb-14 reveal">
          <h2
            className="text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#384401] text-center"
            style={{ fontFamily: "'Poetsen One', sans-serif" }}
          >
            Top Selling Products
          </h2>
        </div>

        {/* 4-Column Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 w-full">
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
                className="w-full bg-[#FAF4E6] rounded-[22px] overflow-hidden border border-[#eeddb9] shadow-md flex flex-col relative z-20 transition-all duration-300 hover:shadow-lg cursor-pointer"
              >
                {/* Product Image */}
                <div className="w-full h-[240px] sm:h-[260px] relative overflow-hidden bg-[#e8ccb2]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />

                  {/* Best Seller Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-0 bg-[#3a2a18] text-white text-[10px] font-jakarta font-bold pl-3.5 pr-4 py-2 rounded-r-lg flex items-center gap-1.5 shadow-sm z-10">
                      <Star className="w-3 h-3 fill-[#f3a847] text-[#f3a847]" />
                      {product.badge}
                    </div>
                  )}
                </div>

                {/* Product Info with Torn Paper Background */}
                <div
                  className="flex flex-col flex-grow px-4 pb-5 pt-20 relative z-20 -mt-20 bg-cover bg-no-repeat bg-top"
                  style={{
                    backgroundImage:
                      "url('/images/product-section/bottom-paper-texture.webp')",
                  }}
                >
                  <span className="text-[#6d5e50] font-jakarta text-[11px] font-semibold mb-0.5">
                    {product.category}
                  </span>
                  <h3 className="text-[#2c1f14] font-jakarta font-bold text-lg leading-snug mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[#6d5e50] font-jakarta text-[11px] leading-snug mb-3">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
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
                  <div className="flex items-center gap-2 mb-3.5">
                    <span className="text-[#1a110a] font-jakarta font-bold text-2xl leading-none">
                      ₹{currentPrice}
                    </span>
                    {hasDiscount && currentOriginalPrice > currentPrice && (
                      <>
                        <span className="text-[#8e7e6f] font-jakarta text-xs line-through">
                          ₹{currentOriginalPrice}
                        </span>
                        <span className="bg-[#e8e3d5] text-[#3e2c1c] font-jakarta text-[10px] font-bold px-2 py-0.5 rounded">
                          {displayDiscount}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Weight selection and Qty Row */}
                  <div className="flex items-center justify-between gap-2 mb-4 flex-nowrap">
                    <div className="flex items-center gap-1 min-w-0">
                      <span className="text-[#1a110a] font-jakarta text-[11px] font-bold whitespace-nowrap shrink-0">
                        Weight:
                      </span>
                      <div className="flex items-center gap-1">
                        {product.weights.map((w) => {
                          const wName =
                            typeof w === 'object' && w !== null && w.weight
                              ? w.weight
                              : w;
                          const label = String(wName).replace(/\s+/g, '');
                          return (
                            <button
                              key={wName}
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

                    {/* Quantity selector */}
                    <div className="flex items-center justify-between bg-white border border-[#d2c9b4] rounded-lg h-7 px-1.5 gap-1 shrink-0">
                      <button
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

                  {/* Actions buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="bg-[#f3b63a] hover:bg-[#e5a629] text-[#1a110a] text-[13px] font-jakarta font-bold py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="bg-[#384401] hover:bg-[#2b3501] text-white text-[13px] font-jakarta font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
