'use client';

import { use, useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/Product/ProductCard';
import { PRODUCTS, Product } from '@/data/products-list';
import categoriesData from '@/data/categories.json';
import { Star, Minus, Plus, ArrowLeft, Heart, Share2, Calendar, MessageSquare, ChevronDown, ChevronUp, ThumbsUp, ThumbsDown, ShieldCheck, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Category } from '@/types';
import { useApp } from '@/lib/context/AppContext';
import { Icon } from '@iconify/react';
import { getVariantPrice, getVariantOriginalPrice } from '@/lib/variantPrice';
import MusicToggleButton from '@/components/MusicToggleButton';

/** Renders N/5 stars with accurate partial fill using SVG linearGradient per star */
function StarRating({ rating, size = 16, gap = 2 }: { rating: number; size?: number; gap?: number }) {
  const uid = `sr-${Math.round(rating * 10)}`;
  return (
    <div className="inline-flex items-center" style={{ gap }}>
      {[...Array(5)].map((_, i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        const gradId = `${uid}-${i}`;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset={`${fill * 100}%`} stopColor="#f3a847" />
                <stop offset={`${fill * 100}%`} stopColor="#e5e7eb" />
              </linearGradient>
            </defs>
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={`url(#${gradId})`}
              stroke={fill > 0 ? '#f3a847' : '#d1d5db'}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Unwrap the params promise
  const { id } = use(params);

  const { addToCart, addProductReview, editProductReview, deleteProductReview, showConfirm, showToast, user, cart, products: dbProducts } = useApp();

  const products = useMemo(() => {
    return dbProducts && dbProducts.length > 0 ? dbProducts : (PRODUCTS as unknown as Product[]);
  }, [dbProducts]);

  const categories = categoriesData as Category[];

  // Find the current product
  const product = useMemo(() => {
    return products.find((p) => p.id === id);
  }, [products, id]);

  // Find category name
  const category = useMemo(() => {
    if (!product) return null;
    return categories.find((c) => c.id === product.category.toLowerCase().replace(/\s+/g, '-'));
  }, [categories, product]);

  // Interactive State
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState('250 g');
  
  const weights = useMemo(() => {
    if (!product || !product.weights) return ['250 g', '500 g', '1 kg'];
    return product.weights.map((w: any) => (typeof w === 'object' && w !== null && w.weight) ? w.weight : w);
  }, [product]);

  useEffect(() => {
    if (product?.weights && product.weights.length > 0) {
      const requestedWeight = new URLSearchParams(window.location.search).get('weight');
      const normalizedReq = requestedWeight ? requestedWeight.toLowerCase().replace(/\s+/g, '') : '';
      const matched = normalizedReq
        ? product.weights.find((w: any) => {
            const str = (typeof w === 'object' && w !== null && w.weight) ? w.weight : w;
            return String(str).toLowerCase().replace(/\s+/g, '') === normalizedReq;
          })
        : null;
      const resolvedMatch = matched
        ? (typeof matched === 'object' && matched !== null && matched.weight ? matched.weight : matched)
        : null;
      const firstWeight = (typeof product.weights[0] === 'object' && product.weights[0] !== null && product.weights[0].weight)
        ? product.weights[0].weight
        : product.weights[0];
      setSelectedWeight(resolvedMatch || firstWeight);
    }
  }, [product]);
  
  // Calculate dynamic variant prices
  const currentPrice = useMemo(() => {
    if (!product) return 0;
    return getVariantPrice(product.price, selectedWeight, product.weights);
  }, [product, selectedWeight]);

  const discount = product?.discount;
  const hasDiscount = !!discount && discount !== '0%' && discount !== '0% OFF';

  const currentOriginalPrice = useMemo(() => {
    if (!product) return 0;
    const baseOriginal = product.originalPrice || (hasDiscount ? Math.round(product.price / (1 - (parseInt(discount!.replace(/[^0-9]/g, '')) || 20) / 100)) : product.price);
    return getVariantOriginalPrice(baseOriginal, selectedWeight, product.weights);
  }, [product, selectedWeight, hasDiscount, discount]);

  const currentStock = useMemo(() => {
    if (!product) return 0;
    const stockVal = typeof product.stock === 'number' ? product.stock : parseInt(String(product.stock), 10);
    const safeBaseStock = isNaN(stockVal) ? 0 : stockVal;

    if (!product.weights || !Array.isArray(product.weights)) return safeBaseStock;
    const cleanWeight = selectedWeight.toLowerCase().replace(/\s+/g, '');
    const variant = product.weights.find((w: any) => {
      const wName = typeof w === 'object' && w !== null && w.weight ? w.weight : w;
      return typeof wName === 'string' && wName.toLowerCase().replace(/\s+/g, '') === cleanWeight;
    });
    if (typeof variant === 'object' && variant !== null && variant.stock !== undefined) {
      const vStock = typeof variant.stock === 'number' ? variant.stock : parseInt(String(variant.stock), 10);
      return isNaN(vStock) ? 0 : vStock;
    }
    return safeBaseStock;
  }, [product, selectedWeight]);

  // Clamp quantity to stock limits of newly selected variant
  useEffect(() => {
    const stockNum = typeof currentStock === 'number' ? currentStock : parseInt(String(currentStock), 10);
    const safeStock = isNaN(stockNum) ? 0 : stockNum;

    if (safeStock <= 0) {
      setQuantity(0);
    } else {
      setQuantity(prev => {
        const prevNum = typeof prev === 'number' ? prev : parseInt(String(prev), 10);
        const safePrev = isNaN(prevNum) ? 1 : prevNum;
        const clamped = Math.min(Math.max(1, safePrev), safeStock);
        return isNaN(clamped) ? 1 : clamped;
      });
    }
  }, [currentStock]);

  const similarProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id);
  }, [products, product]);

  const similarScrollRef = useRef<HTMLDivElement>(null);

  const scrollSimilar = (direction: 'left' | 'right') => {
    if (similarScrollRef.current) {
      const { scrollLeft, clientWidth } = similarScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      similarScrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const [activeTab, setActiveTab] = useState('description');
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);

  // Sync active tab with ?tab= query parameter (no page reload, shareable URLs)
  useEffect(() => {
    const slugToId: Record<string, string> = {
      description: 'description',
      benefits: 'ingredients',
      ingredients: 'ingredients',
      'how-to-use': 'recipes',
      recipes: 'recipes',
      reviews: 'reviews',
      faq: 'faq',
    };
    const param = new URLSearchParams(window.location.search).get('tab')?.toLowerCase();
    if (param && slugToId[param]) {
      setActiveTab(slugToId[param]);
    }
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const idToSlug: Record<string, string> = {
      description: 'description',
      ingredients: 'benefits',
      recipes: 'how-to-use',
      reviews: 'reviews',
      faq: 'faq',
    };
    const slug = idToSlug[tabId] || tabId;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', slug);
    window.history.replaceState(window.history.state, '', url.toString());
  };
  
  const router = useRouter();
  const [added, setAdded] = useState(false);

  // Lazy-load the hero video — only fetch + play when panel is visible
  const detailVideoRef = useRef<HTMLVideoElement>(null);
  const detailVideoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = detailVideoRef.current;
    const wrap = detailVideoWrapRef.current;
    if (!video || !wrap || !product) return;

    // Resolve and set correct source live
    const targetSrc = product.video || '/videos/products/product-sample-video.webm';
    if (video.src !== window.location.origin + targetSrc && video.src !== targetSrc) {
      video.src = targetSrc;
      video.load();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(wrap);
    return () => {
      observer.disconnect();
      if (video) video.pause();
    };
  }, [product]);


  const isItemInCart = useMemo(() => {
    if (!product) return false;
    return cart.some(item => 
      item.id === product.id && 
      item.weight.replace(/\s+/g, '') === selectedWeight.replace(/\s+/g, '')
    );
  }, [cart, product, selectedWeight]);

  const hasPurchased = useMemo(() => {
    if (!user || !product) return false;
    const reviewableStatuses = ['Delivered', 'Returned', 'Return Requested', 'Return Rejected'];
    return user.orders?.some(
      (order) => reviewableStatuses.includes(order.status) && order.items?.some((item) => item.id === product.id)
    ) ?? false;
  }, [user, product]);

  const alreadyReviewed = useMemo(() => {
    if (!user || !product) return false;
    return user.reviews?.some((r) => r.productId === product.id) ?? false;
  }, [user, product]);

  // Dynamic reviews states
  const [productReviews, setProductReviews] = useState<any[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5.0);

  // Edit review state
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState<number>(5.0);
  const [editTitle, setEditTitle] = useState<string>('');
  const [editComment, setEditComment] = useState<string>('');

  const handleStartEdit = (rev: any) => {
    setEditingReviewId(rev.id);
    setEditRating(rev.rating);
    setEditTitle(rev.title || '');
    setEditComment(rev.comment || '');
  };

  const handleEditSubmit = async (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!product || !editComment.trim()) return;
    const res = await editProductReview(product.id, reviewId, editRating, editTitle, editComment);
    if (res && res.success) {
      setEditingReviewId(null);
      fetchProductReviewsFromDb();
    }
  };

  const handleDeleteReview = (reviewId: string) => {
    showConfirm(
      'Delete Review',
      'Are you sure you want to permanently delete your review?',
      async () => {
        if (!product) return;
        const res = await deleteProductReview(product.id, reviewId);
        if (res && res.success) {
          fetchProductReviewsFromDb();
        }
      }
    );
  };

  const getDefaultReviews = () => [
    { author: 'Priya S.', rating: 5, time: '2 days ago', title: 'My baby loves the taste!', comment: 'My baby loves the taste and it mixes easily without lumps. Very healthy and natural product.', helpful: 12 },
    { author: 'Rahul K.', rating: 5, time: '1 week ago', title: 'Good quality and packing', comment: 'Good quality product. Packing is also good and delivery was on time.', helpful: 8 },
    { author: 'Anitha N.', rating: 5, time: '2 weeks ago', title: 'Healthy and easy to prepare', comment: 'Healthy and easy to prepare. My child drinks it daily. Highly recommend it.', helpful: 15 },
    { author: 'Deepa M.', rating: 4, time: '3 weeks ago', title: 'Great nutritional product', comment: 'Really impressed with the quality. My toddler enjoys the taste and I feel good knowing it is made from natural ingredients.', helpful: 6 },
    { author: 'Suresh P.', rating: 5, time: '1 month ago', title: 'Best baby malt we have tried', comment: 'We have tried many brands but this one is the best. Mixes smoothly and has a great natural flavour.', helpful: 21 },
    { author: 'Kavitha R.', rating: 5, time: '1 month ago', title: 'Excellent product, pure and natural', comment: 'No artificial taste at all. My daughter finished the entire pack and is asking for more. Will definitely order again.', helpful: 18 },
  ];

  const fetchProductReviewsFromDb = async () => {
    if (!product) return;
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const res = await fetch(`${baseUrl}/products/${product.id}/reviews`);
      const data = await res.json();
      if (data.success && Array.isArray(data.reviews)) {
        setProductReviews(data.reviews);
      } else {
        const allReviews = JSON.parse(localStorage.getItem('village_made_global_reviews') || '{}');
        const customReviews = allReviews[product.id] || [];
        setProductReviews([...customReviews, ...getDefaultReviews()]);
      }
    } catch (e) {
      console.warn("Failed to load reviews from API, falling back:", e);
      const allReviews = JSON.parse(localStorage.getItem('village_made_global_reviews') || '{}');
      const customReviews = allReviews[product.id] || [];
      setProductReviews([...customReviews, ...getDefaultReviews()]);
    }
  };

  useEffect(() => {
    fetchProductReviewsFromDb();
  }, [product]);

  // Set default author name if user is logged in
  useEffect(() => {
    if (user && user.name) {
      setNewReviewAuthor(user.name);
    }
  }, [user]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      const write = params.get('write');
      if (tab === 'reviews') {
        setActiveTab('reviews');
        if (write === 'true' && hasPurchased && !alreadyReviewed) {
          setShowReviewForm(true);
        }
      }
    }
  }, [hasPurchased, alreadyReviewed]);

  const handleStarClick = (ratingValue: number) => {
    setNewReviewRating(ratingValue);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !newReviewComment.trim()) return;

    if (!hasPurchased) {
      showToast("Only verified purchasers can write a review.", "error");
      return;
    }

    if (alreadyReviewed) {
      showToast("You have already reviewed this product.", "error");
      return;
    }

    const res = await addProductReview(
      product.id,
      newReviewAuthor || user?.name || 'Anonymous',
      newReviewRating,
      newReviewTitle || 'Verified Purchase Review',
      newReviewComment
    );

    if (res && res.success) {
      fetchProductReviewsFromDb();
    }

    // Clear form
    setNewReviewTitle('');
    setNewReviewComment('');
    setNewReviewRating(5.0);
    setShowReviewForm(false);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      weight: selectedWeight,
      category: product.category
    }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      weight: selectedWeight,
      category: product.category
    }, quantity);
    router.push('/cart');
  };

  const handleShare = async () => {
    if (!product) return;
    const shareData = {
      title: `Made in Village Organics - ${product.name}`,
      text: `Check out ${product.name} on Made in Village Organics!`,
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  // Fallback default details if JSON doesn't provide them
  const displayReviews = productReviews.length;
  const displayRating = productReviews.length > 0
    ? parseFloat((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1))
    : (product?.rating || 4.7);
  const displayOriginalPrice = product?.originalPrice || (product?.price ? Math.round(product.price * 1.3) : 290);
  const displayDiscount = product?.discount || '14% OFF';

  // Toggle FAQ Accordion
  const toggleFaq = (index: number) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  const formatTitleCase = (str: string) => {
    return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#3E2C1C] flex flex-col justify-between">
        <Navbar />
        <div className="text-center py-40 max-w-md mx-auto px-6">
          <h2 className="text-3xl font-display font-bold mb-4">Product Not Found</h2>
          <p className="text-stone-500 mb-8">
            The product you are looking for does not exist or has been removed from our village catalog.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#C56C4F] hover:bg-[#8B5A3C] text-white font-bold py-3 px-6 rounded-full transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Pantry
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E2C1C]">
      <Navbar />

      <main className="pt-28 pb-4 px-4 md:px-12 lg:px-18">
        <div className="max-w-[1360px] mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-stone-500 font-jakarta font-medium mb-6 select-none">
          <Link href="/" className="hover:text-[#384401] transition-colors">Home</Link>
          <span>&gt;</span>
          <Link href="/products" className="hover:text-[#384401] transition-colors">{product.category}</Link>
          <span>&gt;</span>
          <span className="text-stone-900 font-bold">{product.name} ({selectedWeight})</span>
        </div>

        {/* Main Details Panel */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-[5%] mb-8 md:mb-12 items-stretch justify-between">

          {/* Left Column: Product Image Showcase */}
          <div className="w-full lg:w-[47.5%] flex flex-col">
            <div className="relative w-full max-h-[620px] bg-[#FAF4E6]/20 rounded-[32px] overflow-hidden border border-[#eeddb9]/40 shadow-xs flex items-center justify-center" ref={detailVideoWrapRef}>
              <img
                src={product.image || '/images/products/banana-baby-malt-card.webp'}
                alt={product.name}
                className="w-full h-full max-h-[620px] object-cover object-center block"
              />
            </div>
          </div>

          {/* Right Column: Key Details */}
          <div className="w-full lg:w-[47.5%] flex flex-col py-1">
            <div className="w-full flex flex-col flex-1 justify-between">

              {/* Badge Row & Share Button */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2">
                  <span className="bg-[#FFECCB] text-[#5C4018] text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider font-jakarta">
                    {product.badge || 'Bestseller'}
                  </span>
                  <span className="bg-[#E5ECE0] text-[#3D562C] text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider font-jakarta">
                    Kids Favourite
                  </span>
                </div>
                <button onClick={handleShare} className="p-2 text-stone-500 hover:text-stone-800 transition-colors cursor-pointer">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold font-jakarta text-stone-950 mb-2 leading-tight tracking-tight">
                {formatTitleCase(product.name)} <span className="text-stone-600 text-xl sm:text-2xl font-normal font-jakarta">({selectedWeight})</span>
              </h1>

              {/* Tagline */}
              <p className="text-stone-500 font-semibold text-xs sm:text-sm tracking-wide mb-4">
                Nourishing &nbsp;|&nbsp; Tasty &nbsp;|&nbsp; Easy to Digest
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={displayRating} size={16} gap={2} />
                <span className="text-stone-900 font-bold text-sm font-jakarta">{displayRating}</span>
                <span className="text-stone-505 text-xs font-semibold">({displayReviews} Reviews)</span>
              </div>

              {/* Stock Status */}
              <div className="mb-5 flex items-center gap-2 font-jakarta text-xs">
                {product && currentStock > 0 ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-[#384401] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="font-bold uppercase tracking-wider text-[#384401]">In stock</span>
                    <span className="text-stone-400">·</span>
                    <span className="text-stone-600 font-medium">{currentStock} left</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5 text-[#9A3412] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    <span className="font-bold uppercase tracking-wider text-[#9A3412]">Out of stock</span>
                  </>
                )}
              </div>

              {/* Price Box */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold text-stone-955 font-jakarta">₹{currentPrice}</span>
                  {hasDiscount && currentOriginalPrice > currentPrice && (
                    <>
                      <span className="text-stone-400 line-through text-base">₹{currentOriginalPrice}</span>
                      <span className="text-[#384401] font-extrabold text-base">{discount}</span>
                    </>
                  )}
                </div>
                <span className="text-stone-500 text-xs mt-1 block">Inclusive of all taxes</span>
              </div>

              {/* Select Size and Quantity Row */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                {/* Select Size */}
                <div>
                  <span className="text-stone-900 text-sm font-bold block mb-3 font-jakarta">Select Size</span>
                  <div className="flex gap-3">
                    {weights.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => setSelectedWeight(size)}
                        className={`min-w-[90px] py-2.5 px-4 rounded-xl border text-sm font-bold font-jakarta transition-all cursor-pointer flex items-center justify-center gap-2 ${selectedWeight === size
                          ? 'bg-white border-[#384401] text-[#384401] shadow-xs'
                          : 'bg-white border-[#eeddb9] text-stone-700 hover:bg-[#FAF4E6]/20'
                          }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="shrink-0">
                          <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M3.794 12.783c-.645 3.197-.968 4.795-.11 5.86C4.544 19.706 6.173 19.706 9.43 19.706h5.14c3.257 0 4.886 0 5.744-1.064c.859-1.064.536-2.662-.11-5.86l-.405-2c-.433-2.144-.65-3.216-1.412-3.854c-.763-.638-1.856-.638-4.043-.638H9.656c-2.187 0-3.28 0-4.043.638c-.763.638-.979 1.71-1.412 3.855z" />
                          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" d="M15 6.29V5.5a3 3 0 0 0-6 0v.79" />
                        </svg>
                        <span>{size}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Counter */}
                <div className="flex flex-col gap-1.5 min-w-[130px]">
                  <span className="text-stone-900 text-xs font-bold font-jakarta">Quantity</span>
                  <div className={`flex items-center justify-between border border-[#eeddb9] rounded-xl h-11 px-4 w-full ${product && currentStock <= 0 ? 'bg-stone-100 opacity-60' : 'bg-white'}`}>
                    <button
                      disabled={!product || currentStock <= 0}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 text-stone-600 hover:text-stone-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-stone-855 font-bold font-jakarta">{product && currentStock <= 0 ? 0 : quantity}</span>
                    <button
                      disabled={!product || currentStock <= 0 || quantity >= currentStock}
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 text-stone-600 hover:text-stone-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions Buttons Row */}
              <div className="flex flex-row gap-4 mb-8">
                <button 
                  disabled={!product || currentStock <= 0}
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-white shadow-xs ${
                    !product || currentStock <= 0
                      ? 'bg-stone-300 text-stone-505 cursor-not-allowed'
                      : added 
                        ? 'bg-[#C56C4F] scale-[0.98] cursor-pointer' 
                        : 'bg-[#384401] hover:bg-[#2b3501] cursor-pointer'
                  }`}
                >
                  {!product || currentStock <= 0 ? 'Out of Stock' : added ? 'Added to Cart! ✓' : 'Add to Cart'}
                </button>
                <button 
                  disabled={!product || currentStock <= 0}
                  onClick={isItemInCart ? () => router.push('/cart') : handleBuyNow}
                  className={`flex-1 h-12 text-sm font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 ${
                    !product || currentStock <= 0
                      ? 'bg-stone-300 text-stone-505 cursor-not-allowed'
                      : isItemInCart 
                        ? 'bg-[#f3b63a] hover:bg-[#e5a629] text-[#1a110a] cursor-pointer' 
                        : 'bg-[#f3b63a] hover:bg-[#e5a629] text-[#1a110a] cursor-pointer'
                  }`}
                >
                  {!product || currentStock <= 0 ? 'Out of Stock' : isItemInCart ? 'View in Cart ✓' : 'Buy Now'}
                </button>
              </div>

              {/* Value Pros Statement Row */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-3 py-5 border-t border-stone-200 text-stone-700 text-sm font-semibold justify-between items-start sm:items-center">
                <div className="flex items-center gap-3">
                  <img src="/images/products/details-page/icon-images/carbon_delivery-truck.svg" alt="" className="w-8 h-8 shrink-0 object-contain" />
                  <div className="flex flex-col">
                    <span className="font-bold text-stone-955 text-sm leading-tight">Free Shipping</span>
                    <span className="text-stone-500 text-xs font-normal leading-tight mt-0.5">on orders above ₹499</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:border-x sm:border-stone-250 sm:px-5">
                  <img src="/images/products/details-page/icon-images/secure-payment.svg" alt="" className="w-8 h-8 shrink-0 object-contain" />
                  <div className="flex flex-col">
                    <span className="font-bold text-stone-955 text-sm leading-tight">Secure Payment</span>
                    <span className="text-stone-500 text-xs font-normal leading-tight mt-0.5">100% secure checkout</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img src="/images/products/details-page/icon-images/easy-returns.svg" alt="" className="w-8 h-8 shrink-0 object-contain" />
                  <div className="flex flex-col">
                    <span className="font-bold text-stone-955 text-sm leading-tight">Easy Returns</span>
                    <span className="text-stone-500 text-xs font-normal leading-tight mt-0.5">7 days return policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Menu Header — sticky below navbar */}
        <div className="sticky top-[72px] z-40 bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#eeddb9]/40 mb-6 flex md:justify-center pb-3 md:pb-1 -mx-4 md:-mx-12 lg:-mx-24 px-4 md:px-12 lg:px-24">
          <div className="grid grid-cols-2 md:flex md:justify-center gap-x-8 gap-y-3 md:gap-24 w-full md:w-auto">
            {[
              { id: 'description', label: 'Description' },
              { id: 'ingredients', label: 'Benefits' },
              { id: 'recipes', label: 'How to use' },
              { id: 'reviews', label: `Reviews (${displayReviews})` },
              { id: 'faq', label: 'FAQ' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-2 md:py-3 text-sm sm:text-base  cursor-pointer transition-all relative text-center w-full md:w-auto ${activeTab === tab.id
                  ? 'text-[#384401] font-bold'
                  : 'text-stone-700 hover:text-[#384401]'
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#384401] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Display Area */}
        <div className="min-h-[60vh] [overflow-anchor:none]">

          {/* TAB 0: HOW TO USE */}
          {activeTab === 'recipes' && (
            <div className="w-full font-jakarta py-2">
              {/* Heading */}
              <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-bold text-[#384401] mb-2">
                  How to Use
                </h3>
                <p className="text-stone-800 text-sm md:text-base">
                  Simple steps to make a nourishing, wholesome porridge for your little one
                </p>
              </div>

              {/* 5 Step Cards */}
              {(() => {
                const htu = (product as any).howToUse;
                const steps = (htu?.steps && Array.isArray(htu.steps) && htu.steps.length > 0)
                  ? htu.steps
                  : [
                      {
                        step: 'Step 1',
                        title: 'Measure',
                        desc: `Take the required quantity of ${formatTitleCase(product.name)} Powder.`,
                      },
                      {
                        step: 'Step 2',
                        title: 'Mix',
                        desc: 'Add a small amount of clean water and mix well to make a smooth, lump-free paste.',
                      },
                      {
                        step: 'Step 3',
                        title: 'Cook',
                        desc: 'Add the remaining water and cook over low to medium heat, stirring continuously.',
                      },
                      {
                        step: 'Step 4',
                        title: 'Thicken',
                        desc: 'Cook until well done and it reaches a smooth porridge consistency, remove from heat.',
                      },
                      {
                        step: 'Step 5',
                        title: 'Cool & Serve',
                        desc: "Allow it to cool and serve according to the baby's age and preferred consistency.",
                      },
                    ];
                return (
              <div className="flex flex-wrap justify-center gap-5 mb-8">
                {steps.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="relative w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(20%-1rem)] bg-[#F7EFE0] border border-[#E6D3B1] rounded-2xl pt-9 pb-6 px-4 text-center shadow-md shadow-[#3E2C1C]/10 hover:shadow-lg transition-shadow flex flex-col items-center mt-3"
                  >
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4A5D00] text-white text-xs font-bold px-5 py-1.5 rounded-full whitespace-nowrap shadow-xs">
                      {item.step || `Step ${idx + 1}`}
                    </span>
                    <div className={`w-24 h-20 flex items-center justify-center mb-3 text-[#384401] ${item.image ? '' : 'w-16 h-16 rounded-full bg-[#EFE6DB] border border-[#E2D4BC]'}`}>
                      {item.image ? (
                        <img src={item.image} alt={item.title || `Step ${idx + 1}`} className="w-full h-full object-contain" />
                      ) : (
                        <>
                          {idx === 0 && (
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 13a8 8 0 0 0 16 0H4Z" />
                              <path d="M12 13v-3M16 5l-4 5" />
                            </svg>
                          )}
                          {idx === 1 && (
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 13a8 8 0 0 0 16 0H4Z" />
                              <path d="M16 3v5M14 6l2 2 2-2" />
                            </svg>
                          )}
                          {idx === 2 && (
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 10h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2Z" />
                              <path d="M8 21h8M12 18v3" />
                              <path d="M9 6c0-1 1-1.5 1-2.5M14 6c0-1 1-1.5 1-2.5" />
                            </svg>
                          )}
                          {idx === 3 && (
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 11h16v1a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-1Z" />
                              <path d="M12 11l4-7" />
                            </svg>
                          )}
                          {idx >= 4 && (
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 12a8 8 0 0 0 16 0H4Z" />
                              <path d="M8 12a4 4 0 0 1 8 0" />
                            </svg>
                          )}
                        </>
                      )}
                    </div>
                    <h4 className="text-[#384401] font-bold text-base mb-2">
                      {item.title}
                    </h4>
                    <p className="text-stone-700 text-xs leading-relaxed">
                      {item.desc || item.description}
                    </p>
                  </div>
                ))}
              </div>
                );
              })()}

              {/* Callout Note Bar & Bottom Section */}
              {(() => {
                const htu = (product as any).howToUse || {};
                const babiesNote = htu.babiesNote || 'No need to add sugar or salt.';
                const adultsNote = htu.adultsNote || 'Sugar or salt may be added according to individual taste and dietary preference.';
                const servingGuidance = htu.servingGuidance || "Begin with a small serving and a smooth, easy-to-digest consistency, keeping your little one's small tummy and developing digestion in mind. As your baby grows, gradually increase the serving size and progress towards a slightly thicker, age-appropriate consistency.";
                const storageItems = (Array.isArray(htu.storage) ? htu.storage : (typeof htu.storage === 'string' ? htu.storage.split('\n') : []))
                  .map((s: string) => s.trim())
                  .filter(Boolean);
                const finalStorage = storageItems.length > 0
                  ? storageItems
                  : [
                      'Store in a cool, dry place away from direct sunlight.',
                      'Keep the pack tightly sealed after every use.',
                      'Always use a clean, dry spoon and protect from moisture.',
                    ];

                return (
                  <>
                    {/* Callout Note Bar */}
                    <div className="bg-[#F8ECDC] rounded-2xl md:rounded-full px-6 py-4 mb-10 flex flex-col md:flex-row items-start md:items-center justify-center gap-4 md:gap-8">
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/products/details-page/baby-icon.png"
                          alt="For babies"
                          className="w-9 h-9 rounded-full object-cover shrink-0"
                        />
                        <p className="text-xs sm:text-sm text-stone-900">
                          <span className="font-bold">For babies:</span> {babiesNote}
                        </p>
                      </div>

                      <div className="hidden md:block w-px h-7 bg-[#E0CCA8]" />

                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-white/70 flex items-center justify-center shrink-0 text-[#9A5236]">
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </span>
                        <p className="text-xs sm:text-sm text-stone-900">
                          <span className="font-bold">For older children &amp; adults:</span> {adultsNote}
                        </p>
                      </div>
                    </div>

                    {/* Bottom 2-column row: Serving Guidance & Storage */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-2">
                      <div>
                        <h4 className="text-lg font-bold text-[#384401] mb-3">
                          Serving Guidance
                        </h4>
                        <p className="text-stone-800 text-sm leading-relaxed">
                          {servingGuidance}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-[#384401] mb-3">
                          Storage
                        </h4>
                        <ul className="space-y-2.5 text-stone-800 text-sm leading-relaxed">
                          {finalStorage.map((line: string, sIdx: number) => (
                            <li key={sIdx} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C56C4F] mt-2 shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* TAB 1: DESCRIPTION */}
          {activeTab === 'description' && (
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-between">
              {/* Left text column */}
              <div className="w-full lg:w-[55%] flex flex-col">
                <h3 className="text-lg md:text-xl font-bold font-jakarta text-[#384401] mb-3">
                  About the Product
                </h3>
                <p className="text-stone-900 text-sm leading-relaxed mb-3 font-jakarta">
                  {product.description || `${formatTitleCase(product.name)} is a wholesome product prepared from premium ingredients to deliver authentic taste and natural nourishment.`}
                </p>
                {(((product as any).shelfLifeDetails || (product as any).shelfLife) || (Array.isArray((product as any).suitableFor) && (product as any).suitableFor.length > 0)) && (
                  <div className="flex flex-col gap-3 mb-6 mt-4 font-jakarta">
                    {((product as any).shelfLifeDetails || (product as any).shelfLife) && (
                      <div className="flex items-start gap-3 border-l-2 border-[#384401] bg-[#F7EFE0]/70 rounded-r-lg px-4 py-2.5">
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#384401] mb-0.5">
                            Shelf Life
                          </span>
                          <p className="text-stone-800 text-sm leading-snug">
                            {(product as any).shelfLifeDetails || `Best before ${(product as any).shelfLife} from the date of manufacturing.`}
                          </p>
                        </div>
                      </div>
                    )}
                    {Array.isArray((product as any).suitableFor) && (product as any).suitableFor.length > 0 && (
                      <div className="flex items-start gap-3 border-l-2 border-[#C56C4F] bg-[#F7EFE0]/70 rounded-r-lg px-4 py-2.5">
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#9A4B2F] mb-1.5">
                            Suitable For
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {(product as any).suitableFor.map((target: any, idx: number) => (
                              <span
                                key={idx}
                                className="inline-block bg-white border border-[#E6D3B1] text-stone-800 text-xs font-semibold px-2.5 py-1 rounded-md"
                              >
                                {target.label} <span className="text-stone-500 font-normal">({target.value})</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(() => {
                  const pAny = product as any;
                  const ing = product.ingredients as any;
                  const ingredientsText =
                    typeof pAny.ingredientsText === 'string' && pAny.ingredientsText.trim()
                      ? pAny.ingredientsText.trim()
                      : typeof ing === 'string' && ing.trim()
                      ? ing.trim()
                      : Array.isArray(ing) && ing.length > 0
                      ? ing
                          .map((i: any) =>
                            typeof i === 'string' ? i : i?.name || i?.title || ''
                          )
                          .filter(Boolean)
                          .join(', ')
                      : ing && typeof ing === 'object' && typeof ing.text === 'string' && ing.text.trim()
                      ? ing.text.trim()
                      : '';
                  if (!ingredientsText) return null;
                  return (
                    <>
                      <h3 className="text-lg md:text-xl font-bold font-jakarta text-[#384401] mb-3">
                        Ingredients
                      </h3>
                      <div className="bg-[#EEF2E0] px-3.5 py-2 rounded-md mb-5">
                        <p className="text-stone-900 text-sm font-medium font-jakarta">
                          {ingredientsText}
                        </p>
                      </div>
                    </>
                  );
                })()}

                {/* Quality / Ingredient Badges */}
                {(() => {
                  const badges = Array.isArray((product as any).ingredientBadges)
                    ? (product as any).ingredientBadges
                    : [];
                  if (badges.length > 0) {
                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
                        {badges.map((badge: any, bIdx: number) => {
                          const iconVal = badge.icon || badge.iconify || '';
                          const isUrl = typeof iconVal === 'string' && (iconVal.startsWith('http') || iconVal.startsWith('/'));
                          return (
                            <div key={bIdx} className="flex flex-col items-center text-center px-3 py-2 gap-2">
                              {isUrl ? (
                                <img src={iconVal} alt={badge.label || ''} className="w-6 h-6 object-contain" />
                              ) : iconVal ? (
                                <Icon icon={iconVal} className="w-6 h-6 text-[#384401]" />
                              ) : (
                                <Icon icon="lucide:check-circle" className="w-6 h-6 text-[#384401]" />
                              )}
                              <span className="text-[11px] font-semibold text-stone-900 font-jakarta leading-tight">
                                {badge.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                  return (
                    <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
                      <div className="flex flex-col items-center text-center px-3 py-2 gap-2">
                        <svg className="w-6 h-6 text-[#384401]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 2l20 20" />
                          <path d="M16.5 7.5 12 3 7.5 7.5" />
                          <path d="M5 12l7 7 3.5-3.5" />
                        </svg>
                        <span className="text-[11px] font-semibold text-stone-900 font-jakarta leading-tight">No Added<br />Sugar or salt</span>
                      </div>
                      <div className="flex flex-col items-center text-center px-3 py-2 gap-2">
                        <svg className="w-6 h-6 text-[#384401]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 2v7.31L4.89 19.5A1.5 1.5 0 0 0 6.23 22h11.54a1.5 1.5 0 0 0 1.34-2.5L14 9.31V2" />
                          <path d="M8.5 2h7" />
                          <path d="M2 2l20 20" />
                        </svg>
                        <span className="text-[11px] font-semibold text-stone-900 font-jakarta leading-tight">No<br />Preservatives</span>
                      </div>
                      <div className="flex flex-col items-center text-center px-3 py-2 gap-2">
                        <svg className="w-6 h-6 text-[#384401]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                          <path d="M2 2l20 20" />
                        </svg>
                        <span className="text-[11px] font-semibold text-stone-900 font-jakarta leading-tight">No Artificial<br />Colours</span>
                      </div>
                      <div className="flex flex-col items-center text-center px-3 py-2 gap-2">
                        <svg className="w-6 h-6 text-[#384401]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 3h6" />
                          <path d="M10 3v5.5L4.5 19a1.5 1.5 0 0 0 1.3 2.25h12.4a1.5 1.5 0 0 0 1.3-2.25L14 8.5V3" />
                          <path d="M9 15l6 6M15 15l-6 6" />
                        </svg>
                        <span className="text-[11px] font-semibold text-stone-900 font-jakarta leading-tight">No Added<br />Chemicals</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Right showcase image */}
              <div className="w-full lg:w-[40%] flex flex-col">
                <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm">
                  <Image
                    src={(product as any).descriptionImage || "/images/products/details-page/description-image-1.webp"}
                    alt={`${product.name} showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INGREDIENTS */}
          {activeTab === 'ingredients' && (
            <div className="w-full font-jakarta text-sm font-semibold text-stone-850">
              {(() => {
                const ing = product.ingredients;
                if (ing && !Array.isArray(ing) && typeof ing === 'object') {
                  const ingObj = ing as any;
                  const desktopUrl = ingObj.desktop || "/images/products/details-page/ingredients-image.webp";
                  let tabletUrl = desktopUrl;
                  if (!ingObj.useSameForTab) {
                    tabletUrl = ingObj.tablet || desktopUrl;
                  }
                  let mobileUrl = desktopUrl;
                  if (ingObj.useSameForMobile === 'tablet') {
                    mobileUrl = tabletUrl;
                  } else if (ingObj.useSameForMobile === 'none') {
                    mobileUrl = ingObj.mobile || desktopUrl;
                  }
                  return (
                    <picture className="w-full">
                      <source media="(max-width: 639px)" srcSet={mobileUrl} />
                      <source media="(max-width: 1023px)" srcSet={tabletUrl} />
                      <img
                        src={desktopUrl}
                        alt="Ingredients infographics"
                        className="w-full h-auto rounded-2xl object-cover"
                      />
                    </picture>
                  );
                } else if (Array.isArray(ing) && ing.length > 0) {
                  return (
                    <div className="flex flex-col gap-3">
                      <span className="text-[#384401] font-black uppercase text-xs sm:text-sm tracking-wider mb-2 block">Catalog Ingredients</span>
                      <div className="flex flex-wrap gap-2.5">
                        {ing.map((ingredient: string, idx: number) => (
                          <span key={idx} className="bg-white border border-[#eeddb9] text-[#704632] px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-2xs">
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <img
                      src="/images/products/details-page/ingredients-image.webp"
                      alt="Ingredients infographics"
                      className="w-full h-auto rounded-2xl"
                    />
                  );
                }
              })()}
            </div>
          )}

          {/* TAB 3: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left statistics card summary */}
              <div className="lg:col-span-4 flex flex-col gap-5">
                <h3 className="text-base font-bold font-jakarta text-[#384401] mb-2 tracking-wide uppercase">Customer Reviews</h3>
                
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-[#384401] font-jakarta">{displayRating}</span>
                  <StarRating rating={displayRating} size={16} gap={2} />
                </div>
                <span className="text-stone-900 text-xs font-medium font-jakarta -mt-2">Based on {displayReviews} verified reviews</span>

                {/* Rating bars */}
                <div className="w-full flex flex-col gap-4 mt-2">
                  {[
                    { stars: 5, pct: '92%', count: 118 },
                    { stars: 4, pct: '6%', count: 8 },
                    { stars: 3, pct: '1%', count: 1 },
                    { stars: 2, pct: '1%', count: 1 },
                    { stars: 1, pct: '0%', count: 0 }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm font-bold font-jakarta text-stone-900">
                      <span className="w-6 text-left">{item.stars} ★</span>
                      <div className="flex-1 mx-3 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#384401] rounded-full" style={{ width: item.pct }} />
                      </div>
                      <span className="w-8 text-right text-stone-600 font-bold">{item.pct}</span>
                      <span className="w-10 text-right text-stone-700 font-normal">({item.count})</span>
                    </div>
                  ))}
                </div>

                {/* Verified reviews block */}
                <div className="flex items-center gap-6 py-4 px-10 bg-[#F5F6EF] rounded-[16px] border border-[#DBDBDB] mt-4 shadow-2xs">
                  <div className="text-[#384401] shrink-0">
                    <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9.3V24C6 38.7 24 45 24 45C24 45 42 38.7 42 24V9.3L24 3L6 9.3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                      <path d="M16.3477 22.3455L22.0017 28.0015L33.3157 16.6875" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-black font-medium text-sm font-jakarta">All reviews are from</span>
                    <span className="text-[#3B5001] font-semibold text-md font-jakarta">Verified purchases</span>
                  </div>
                </div>

                 {/* Write a review box */}
                <div className="p-6 bg-[#FCF9F5] border border-[#DBDBDB] rounded-[16px] mt-2 shadow-2xs">
                  <span className="text-stone-950 font-black text-base sm:text-lg block mb-1.5 font-jakarta">Share your experience</span>
                  <span className="text-stone-700 text-xs sm:text-sm font-semibold block mb-5 font-jakarta">Your review helps other parents make the right choice.</span>
                  
                  {!user ? (
                    <div className="text-center py-3">
                      <p className="text-sm text-stone-600 font-bold mb-4 font-jakarta">Please log in to share your experience with this provision.</p>
                      <button
                        onClick={() => router.push(`/login?redirect=/products/${product.id}`)}
                        className="w-full py-3 bg-[#704632] hover:bg-[#5b3827] text-white text-xs sm:text-sm font-black uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs font-jakarta"
                      >
                        Log In to Write Review
                      </button>
                    </div>
                  ) : !hasPurchased ? (
                    <div className="text-center py-5 bg-amber-50/50 border border-amber-200/60 rounded-xl px-4">
                      <p className="text-xs sm:text-sm md:text-base text-stone-700 font-bold font-jakarta leading-relaxed">
                        🔒 Reviews can only be submitted by customers who have purchased, received, and used <span className="font-black text-stone-950">{product.name}</span>
                      </p>
                    </div>
                  ) : alreadyReviewed ? (
                    <div className="text-center py-5 bg-stone-50 border border-stone-200 rounded-xl px-4">
                      <p className="text-xs sm:text-sm md:text-base text-stone-700 font-bold font-jakarta leading-relaxed">
                        ✨ You have already reviewed this product. You can modify or remove your existing review below.
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowReviewForm(true)}
                      className="w-full py-3 bg-[#384401] hover:bg-[#252d00] text-white font-black text-xs sm:text-sm uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs font-jakarta"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>
                      Write a Review
                    </button>
                  )}
                </div>
              </div>

              {/* Right reviews stream — 2 per row on desktop */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {productReviews.map((rev, idx) => {
                  const getInitials = (name: string) => {
                    const parts = name.split(' ');
                    if (parts.length >= 2) {
                      return (parts[0][0] + parts[1][0]).toUpperCase();
                    }
                    return name.substring(0, 2).toUpperCase();
                  };

                  const isMyReview = user && (user.reviews?.some(ur => ur.id === rev.id) || rev.mobile === user.mobile || rev.author === user.name);

                  if (editingReviewId === rev.id) {
                    return (
                      <form 
                        key={idx} 
                        onSubmit={(e) => handleEditSubmit(e, rev.id)} 
                        className="bg-[#FEFAF5] border border-[#384401] rounded-[20px] p-5 flex flex-col shadow-xs gap-4.5 font-jakarta text-stone-900"
                      >
                        <h4 className="text-sm sm:text-base font-black text-[#384401] uppercase tracking-wider">Edit Your Review</h4>
                        
                        {/* Edit Rating */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide block">Rating *</label>
                          <div className="flex items-center gap-3">
                            <div className="flex text-[#f3a847] gap-1.5 select-none">
                              {[1, 2, 3, 4, 5].map((val) => {
                                const fill = Math.min(1, Math.max(0, editRating - (val - 1)));
                                const gradId = `edit-star-${val}`;
                                return (
                                  <button
                                    type="button"
                                    key={val}
                                    onClick={() => setEditRating(val)}
                                    className="focus:outline-hidden hover:scale-110 transition-transform cursor-pointer"
                                  >
                                    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <defs>
                                        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                                          <stop offset={`${fill * 100}%`} stopColor="#f3a847" />
                                          <stop offset={`${fill * 100}%`} stopColor="#e5e7eb" />
                                        </linearGradient>
                                      </defs>
                                      <polygon
                                        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                                        fill={`url(#${gradId})`}
                                        stroke={fill > 0 ? '#f3a847' : '#d1d5db'}
                                        strokeWidth="1.5"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </button>
                                );
                              })}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <input
                                type="number"
                                min="1"
                                max="5"
                                step="0.1"
                                value={editRating}
                                onChange={(e) => {
                                  const num = parseFloat(e.target.value);
                                  if (!isNaN(num) && num >= 1 && num <= 5) setEditRating(num);
                                }}
                                className="w-14 h-8 px-2 border border-[#DBDBDB] bg-white rounded-lg text-xs sm:text-sm font-black text-center text-stone-900 focus:outline-hidden"
                              />
                              <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wide">Points</span>
                            </div>
                          </div>
                        </div>

                        {/* Edit Title */}
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide block">Review Title</label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            placeholder="Review Title"
                            className="w-full h-10 px-3.5 bg-white border border-[#eeddb9]/80 focus:border-[#384401] rounded-xl text-xs sm:text-sm font-medium focus:outline-hidden"
                          />
                        </div>

                        {/* Edit Comment */}
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide block">Your Comment *</label>
                          <textarea
                            required
                            rows={3}
                            value={editComment}
                            onChange={(e) => setEditComment(e.target.value)}
                            placeholder="Comment"
                            className="w-full px-3.5 py-2.5 bg-white border border-[#eeddb9]/80 focus:border-[#384401] rounded-xl text-xs sm:text-sm font-medium resize-none focus:outline-hidden"
                          />
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2 justify-end mt-1">
                          <button
                            type="button"
                            onClick={() => setEditingReviewId(null)}
                            className="bg-white border border-[#eeddb9] hover:bg-stone-50 text-stone-750 font-black px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="bg-[#384401] hover:bg-[#252d00] text-white font-black px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      </form>
                    );
                  }

                  return (
                    <div key={idx} className="bg-[#FEFAF5] border border-[#939393] rounded-[20px] p-5 flex flex-col shadow-2xs">
                      {/* Avatar row */}
                      <div className="flex items-center justify-between mb-3 gap-2">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-[#EFE6DB] text-[#384401] flex items-center justify-center font-bold text-xs uppercase select-none font-jakarta">
                            {getInitials(rev.author)}
                          </span>
                          <div className="flex flex-col">
                            <span className="font-bold text-stone-900 text-xs sm:text-sm font-jakarta">{rev.author}</span>
                            <span className="text-stone-700 text-[10px] font-jakarta">{rev.time || '1 day ago'}</span>
                          </div>
                        </div>

                        {/* Edit & Delete Action Buttons */}
                        {isMyReview && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handleStartEdit(rev)}
                              className="p-1 text-stone-500 hover:text-[#384401] hover:bg-[#FAF4E6]/60 rounded-lg transition-colors cursor-pointer"
                              title="Edit Review"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteReview(rev.id)}
                              className="p-1 text-stone-500 hover:text-red-750 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete Review"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Stars row — filled + empty up to 5 */}
                      <div className="flex text-[#f3a847] gap-0.5 mb-3 items-center">
                        <StarRating rating={rev.rating} size={14} gap={1} />
                        <span className="text-[10px] font-bold text-stone-900 ml-1.5 bg-[#FAF4E6] px-1.5 py-0.5 rounded border border-[#eeddb9] font-jakarta">
                          {rev.rating}★
                        </span>
                      </div>

                      {/* Title and comment */}
                      <h4 className="font-bold text-stone-950 text-sm mb-1.5 font-jakarta">{rev.title}</h4>
                      <p className="text-stone-700 text-xs leading-relaxed mb-4 font-jakarta flex-1">{rev.comment}</p>

                    </div>
                  );
                })}
              </div>


            </div>
          )}

          {/* TAB 4: FAQ */}
          {activeTab === 'faq' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                
                {/* Left features sidebar */}
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <h3 className="text-base font-bold font-jakarta text-[#384401] mb-1 tracking-wide uppercase">
                    FREQUENTLY ASKED QUESTIONS
                  </h3>
                  <p className="text-stone-900 text-xs sm:text-sm mb-2 font-jakarta">
                    Find answer to common questions about <span className="font-extrabold text-stone-900">{formatTitleCase(product.name)}</span>.
                  </p>

                  <div className="border border-stone-400/80 rounded-2xl p-6 flex flex-col gap-5 bg-[#FAF9F5] shadow-2xs">
                    <h3 className="text-stone-900 font-extrabold text-md font-jakarta">Got Questions?</h3>
                    {/* Short accent green line */}
                    <div className="w-10 h-[2px] bg-[#384401] -mt-3" />
                    
                    <p className="text-gray-900 text-xs sm:text-sm font-jakarta leading-relaxed">
                      We&apos;re here to help! Browse through common questions or reach out to us anytime.
                    </p>
                    
                    {/* Full-width divider line */}
                    <div className="w-full h-[1.5px] bg-[#384401]/20 my-1" />

                    <div className="flex items-center gap-4 mb-1">
                      <div className="w-11 h-11 rounded-full bg-[#EAE9D5] text-stone-900 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6.66602 27.9998C7.33268 21.9998 9.99935 17.3332 15.9993 14.6665" stroke="black" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M11.9998 23.9999C20.2905 23.9999 25.9998 19.6159 26.6665 7.99992V5.33325H21.3145C9.31445 5.33325 5.33312 10.6666 5.31445 17.3333C5.31445 18.6666 5.31445 21.3333 7.98112 23.9999H11.9998Z" stroke="black" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[#384401] font-bold text-sm sm:text-base font-jakarta">Natural Ingredients</span>
                        <span className="text-stone-900 text-xs sm:text-sm font-jakarta leading-relaxed mt-0.5">Made with natural grains, cereals and nuts.</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mb-1">
                      <div className="w-11 h-11 rounded-full bg-[#EAE9D5] text-stone-900 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="black" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[#384401] font-bold text-sm sm:text-base font-jakarta">Safe & Health</span>
                        <span className="text-stone-900 text-xs sm:text-sm font-jakarta leading-relaxed mt-0.5">No added preservatives, artificial flavours or colours.</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mb-1">
                      <div className="w-11 h-11 rounded-full bg-[#EAE9D5] text-stone-900 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13.334 21.3333C14.0007 21.7333 14.934 22 16.0007 22C17.0673 22 18.0007 21.7333 18.6673 21.3333M20.0007 16H20.014" stroke="black" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M25.8403 9.084C26.7751 10.4432 27.4197 11.9805 27.7337 13.6C28.1845 13.8184 28.5647 14.1593 28.8308 14.5838C29.0968 15.0082 29.238 15.499 29.238 16C29.238 16.501 29.0968 16.9918 28.8308 17.4162C28.5647 17.8407 28.1845 18.1816 27.7337 18.4C27.158 21.0846 25.6792 23.4907 23.5439 25.2167C21.4086 26.9427 18.746 27.8843 16.0003 27.8843C13.2547 27.8843 10.592 26.9427 8.45674 25.2167C6.32144 23.4907 4.8426 21.0846 4.26699 18.4C3.81613 18.1816 3.4359 17.8407 3.16985 17.4162C2.9038 16.9918 2.7627 16.501 2.7627 16C2.7627 15.499 2.9038 15.0082 3.16985 14.5838C3.4359 14.1593 3.81613 13.8184 4.26699 13.6C4.81934 10.894 6.28818 8.46136 8.42569 6.71249C10.5632 4.96362 13.2385 4.00557 16.0003 4C18.667 4 20.667 5.46667 20.667 7.33333C20.667 9.2 19.467 10.6667 18.0003 10.6667C16.9337 10.6667 16.0003 10.1333 16.0003 9.33333M12.0003 16H12.0137" stroke="black" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[#384401] font-bold text-sm sm:text-base font-jakarta">Made for Babies</span>
                        <span className="text-stone-900 text-xs sm:text-sm font-jakarta leading-relaxed mt-0.5">Specially formulated for babies and young children.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Accordion Questions list */}
                <div className="lg:col-span-8 flex flex-col gap-4">
                  {(product.faqs && product.faqs.length > 0
                    ? product.faqs
                    : [
                        { q: `What is ${formatTitleCase(product.name)}?`, a: `${formatTitleCase(product.name)} is a nutritional health mix specially made for babies and toddlers. It is prepared using carefully selected natural ingredients such as banana, cereals, millets, pulses, and nuts to support healthy growth and daily nutrition.` },
                        { q: `From what age can my baby have ${formatTitleCase(product.name)}?`, a: 'Suitable for babies 6 months and above after starting solid foods.' },
                        { q: `How do I prepare ${formatTitleCase(product.name)}?`, a: 'Mix with water or milk, cook for 5-7 minutes, and serve warm.' },
                        { q: `Can I give ${formatTitleCase(product.name)} every day?`, a: 'Yes, it can be included in your baby\'s daily balanced diet.' },
                        { q: `Does it contain sugar or preservatives?`, a: 'No. It contains no artificial preservatives, colours, or flavours.' }
                      ]
                  ).map((faq: { q: string; a: string }, idx: number) => {
                    const isOpen = faqOpenIndex === idx;
                    return (
                      <div 
                        key={idx} 
                        className={`border border-stone-200/80 rounded-[16px] transition-all duration-300 p-5 shadow-2xs ${
                          isOpen ? 'bg-[#FAF9F5]' : 'bg-white'
                        }`}
                      >
                        <div
                          onClick={() => toggleFaq(idx)}
                          className="w-full flex items-center justify-between cursor-pointer select-none"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                              isOpen ? 'bg-[#A45338] text-white' : 'border border-[#384401]/50 text-[#384401]'
                            }`}>
                              {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </div>
                            <span className={`text-sm sm:text-base font-bold font-jakarta transition-colors ${
                              isOpen ? 'text-[#A45338]' : 'text-stone-900'
                            }`}>{faq.q}</span>
                          </div>
                          {!isOpen && (
                            <ChevronDown className="w-5 h-5 text-stone-900 shrink-0 ml-4" />
                          )}
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                        }`}>
                          <div className="overflow-hidden">
                            <div className="pl-12 text-[#0D0D0D] text-xs sm:text-sm leading-relaxed font-jakarta">
                              {faq.a}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

              {/* Bottom Support links bar */}
                <div className="bg-[#FAF6EE] border border-stone-200 rounded-[20px] p-4 grid grid-cols-1 md:grid-cols-4 gap-4 mt-12 divide-y md:divide-y-0 md:divide-x divide-stone-200">
                  {/* Box 1 */}
                  <div className="flex items-center gap-2.5 pr-2 py-2 md:py-0">
                    <img src="/images/products/details-page/icon-images/faq-icons/headphone.svg" alt="Headphones" className="w-9 h-9 shrink-0 object-contain" />
                    <div className="flex flex-col">
                      <span className="text-stone-900 font-extrabold text-xs font-jakarta tracking-wide">Still Have Questions?</span>
                      <span className="text-stone-900 text-[10px] font-jakarta opacity-80 mt-0.5 font-medium">We&apos;re here to help you!</span>
                    </div>
                  </div>

                  {/* Box 2 */}
                  <div className="flex items-center gap-2.5 px-2 md:pl-5 py-3 md:py-0">
                    <img src="/images/products/details-page/icon-images/faq-icons/whatsapp.svg" alt="WhatsApp" className="w-9 h-9 shrink-0 object-contain" />
                    <div className="flex flex-col">
                      <span className="text-stone-900 font-extrabold text-xs font-jakarta tracking-wide">Chart on Watsapp</span>
                      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-stone-900 text-[10px] font-jakarta opacity-80 mt-0.5 font-medium hover:underline hover:text-[#384401] transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  {/* Box 3 */}
                  <div className="flex items-center gap-2.5 px-2 md:pl-5 py-3 md:py-0">
                    <img src="/images/products/details-page/icon-images/faq-icons/email.svg" alt="Email" className="w-9 h-9 shrink-0 object-contain" />
                    <div className="flex flex-col">
                      <span className="text-stone-900 font-extrabold text-xs font-jakarta tracking-wide">Email Us</span>
                      <a href="mailto:support@villagemade.com" className="text-stone-900 text-[10px] font-jakarta opacity-80 mt-0.5 font-medium hover:underline hover:text-[#384401] transition-colors">
                        support@villagemade.com
                      </a>
                    </div>
                  </div>

                  {/* Box 4 */}
                  <div className="flex items-center gap-2.5 pl-2 md:pl-5 py-2 md:py-0">
                    <img src="/images/products/details-page/icon-images/faq-icons/customer-support.svg" alt="Support" className="w-9 h-9 shrink-0 object-contain" />
                    <div className="flex flex-col">
                      <span className="text-stone-900 font-extrabold text-xs font-jakarta tracking-wide">Customer Support</span>
                      <span className="text-stone-900 text-[10px] font-jakarta opacity-80 mt-0.5 font-medium">Mon - Sat: 9 AM - 6 PM</span>
                    </div>
                  </div>

                </div>
            </>
          )}

        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="w-full mt-16 mb-8 font-jakarta">
            <div className="border-t border-[#eeddb9]/60 pt-12">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tight">You May Also Like</h2>
                  <p className="text-xs sm:text-sm text-stone-500 font-semibold mt-1">Discover other hand-crafted, nutrient-rich provisions from our {product?.category} range.</p>
                </div>
                {/* Arrow navigation buttons */}
                {similarProducts.length > 1 && (
                  <div className={`flex gap-2 self-end sm:self-center ${
                    similarProducts.length <= 2 ? 'sm:hidden' : ''
                  } ${
                    similarProducts.length <= 3 ? 'md:hidden' : ''
                  } ${
                    similarProducts.length <= 4 ? 'lg:hidden' : ''
                  }`}>
                    <button
                      onClick={() => scrollSimilar('left')}
                      className="w-9 h-9 rounded-full border border-stone-300 hover:border-[#384401] bg-[#FAF9F5] hover:bg-white text-stone-700 hover:text-[#384401] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                      aria-label="Previous Products"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => scrollSimilar('right')}
                      className="w-9 h-9 rounded-full border border-stone-300 hover:border-[#384401] bg-[#FAF9F5] hover:bg-white text-stone-700 hover:text-[#384401] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                      aria-label="Next Products"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {similarProducts.length <= 4 ? (
                <>
                  {/* Desktop grid for 4 or fewer items */}
                  <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {similarProducts.map((p) => (
                      <ProductCard key={p.id} product={p as any} />
                    ))}
                  </div>
                  {/* Mobile & Tab carousel for 4 or fewer items */}
                  <div 
                    ref={similarScrollRef}
                    className="flex lg:hidden overflow-x-auto gap-6 pb-6 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                  >
                    {similarProducts.map((p) => (
                      <div key={p.id} className="w-[80%] sm:w-[45%] md:w-[35%] shrink-0 snap-start">
                        <ProductCard product={p as any} />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* Always Carousel if more than 4 items */
                <div 
                  ref={similarScrollRef}
                  className="flex overflow-x-auto gap-6 pb-6 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                  {similarProducts.map((p) => (
                    <div key={p.id} className="w-[80%] sm:w-[45%] md:w-[30%] lg:w-[23.5%] shrink-0 snap-start">
                      <ProductCard product={p as any} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        </div>
      </main>

      {/* Review Modal Popup */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9999] flex items-center justify-center p-4 animate-fade-in font-jakarta">
          <div className="bg-[#FAF9F5] border border-[#eeddb9] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-stone-900">
            {/* Close Button */}
            <button
              onClick={() => setShowReviewForm(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-lg font-black text-[#384401] uppercase tracking-wide mb-1">Write a Review</h3>
            <p className="text-xs text-stone-500 font-semibold mb-4">Share your feedback about <span className="font-bold text-stone-800">{product?.name}</span></p>

            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 text-xs font-semibold">
              {/* Name input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  readOnly={true}
                  placeholder="e.g. Priyan"
                  className="w-full h-10 px-3.5 bg-stone-100 border border-[#eeddb9]/80 focus:border-[#384401] rounded-xl text-xs sm:text-sm font-medium focus:outline-hidden"
                />
              </div>

              {/* Rating GUI star selector + decimal inputs */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide">Rating *</label>
                <div className="flex items-center gap-4">
                  {/* Visual Star GUI */}
                  <div className="flex text-[#f3a847] gap-1.5 select-none">
                    {[1, 2, 3, 4, 5].map((val) => {
                      const fill = Math.min(1, Math.max(0, newReviewRating - (val - 1)));
                      const gradId = `write-star-${val}`;
                      return (
                        <button
                          type="button"
                          key={val}
                          onClick={() => handleStarClick(val)}
                          className="focus:outline-hidden hover:scale-110 transition-transform cursor-pointer"
                          title={`Rate ${val} Stars`}
                        >
                          <svg width="26" height="26" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                                <stop offset={`${fill * 100}%`} stopColor="#f3a847" />
                                <stop offset={`${fill * 100}%`} stopColor="#e5e7eb" />
                              </linearGradient>
                            </defs>
                            <polygon
                              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                              fill={`url(#${gradId})`}
                              stroke={fill > 0 ? '#f3a847' : '#d1d5db'}
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Point input (keyboard support) */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={newReviewRating}
                      onChange={(e) => {
                        const num = parseFloat(e.target.value);
                        if (!isNaN(num) && num >= 1 && num <= 5) {
                          setNewReviewRating(num);
                        }
                      }}
                      className="w-14 h-8 px-2 border border-[#DBDBDB] bg-white rounded-lg text-xs sm:text-sm font-black text-center text-stone-900 focus:outline-hidden"
                    />
                    <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wide">Points</span>
                  </div>
                </div>
              </div>

              {/* Title input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide">Review Title</label>
                <input
                  type="text"
                  value={newReviewTitle}
                  onChange={(e) => setNewReviewTitle(e.target.value)}
                  placeholder="e.g. Highly nutritious and tasty"
                  className="w-full h-10 px-3.5 bg-white border border-[#eeddb9]/80 focus:border-[#384401] rounded-xl text-xs sm:text-sm font-medium focus:outline-hidden"
                />
              </div>

              {/* Comment textarea */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-wide">Your Comment *</label>
                <textarea
                  required
                  rows={4}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Tell us what you and your baby thought of this product..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#eeddb9]/80 focus:border-[#384401] rounded-xl text-xs sm:text-sm font-medium resize-none focus:outline-hidden"
                />
              </div>

              {/* Form CTAs */}
              <div className="flex gap-2 justify-end mt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="bg-white border border-[#eeddb9] hover:bg-stone-50 text-stone-750 font-black px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#384401] hover:bg-[#252d00] text-white font-black px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />

      {/* Background ambient music toggle */}
      <MusicToggleButton />
    </div>
  );
}
