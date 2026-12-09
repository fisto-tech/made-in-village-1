'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Leaf } from 'lucide-react';
import { PRODUCTS } from '@/data/products-list';

export default function ProductMenuSection() {
  const categories = useMemo(() => {
    const cats = Array.from(new Set(PRODUCTS.map((p) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, []);

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);
    return list.slice(0, 8);
  }, [activeCategory]);

  return (
    <section id="product-menu" className="py-20 px-6 md:px-12 bg-[#FAF6EE] text-[#3d2b1f]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#4f5a30] mb-2">
              <Leaf className="w-3.5 h-3.5" />
              Curated Selection
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3d2b1f]">
              Product Menu
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#4f5a30] text-[#fcf9f2] shadow-sm'
                    : 'bg-white border border-[#eeddb9] text-[#5d5449] hover:border-[#4f5a30]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-[#eeddb9]/70 hover:border-[#4f5a30]/50 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-16 rounded-xl bg-[#fcf9f2] border border-[#eeddb9]/50 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                  <img
                    src="/images/products/raagi-malt-pouch.jpg"
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A45338]">
                    {product.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#3d2b1f] truncate group-hover:text-[#4f5a30] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#6d6357] line-clamp-1 mt-0.5">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-display text-lg font-bold text-[#4f5a30]">
                  ₹{product.price}
                </span>
                <ArrowRight className="w-4 h-4 text-[#8b7355] group-hover:translate-x-1 group-hover:text-[#4f5a30] transition-all" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#3d2b1f] hover:bg-[#4f5a30] text-[#fcf9f2] text-sm font-semibold tracking-wide transition-colors"
          >
            View Full Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

