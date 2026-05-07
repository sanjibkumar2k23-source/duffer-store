"use client";

import React from "react"; 
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/context/CartContext";

export default function ProductPage(props: { params: Promise<{ id: string }> }) {
  const { addToCart } = useCart();
  const resolvedParams = React.use(props.params);
  const product = PRODUCTS.find((p) => p.id === resolvedParams.id) || PRODUCTS[0];

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT: Product Image with Frame */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 bg-[#f9f8f6] p-4 md:p-10 rounded-sm border border-gray-100 group overflow-hidden">
              {product.badge && (
                <span className="absolute top-8 left-8 bg-black text-white px-4 py-1.5 text-[10px] font-black z-10 tracking-[0.2em] uppercase shadow-xl">
                  {product.badge}
                </span>
              )}
              <div className="overflow-hidden bg-white shadow-2xl">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full object-cover aspect-[4/5] md:aspect-square hover:scale-105 transition-transform duration-700 ease-in-out" 
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="space-y-8">
              {/* Header */}
              <div className="border-b border-gray-100 pb-6">
                <p className="text-[#ff3f6c] font-black text-[10px] tracking-[0.3em] uppercase mb-3">
                  Duffer Originals &copy;
                </p>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-[0.9]">
                  {product.name}
                </h1>
              </div>

              {/* Price & Status */}
              <div className="flex items-baseline gap-6">
                <span className="text-4xl font-black text-black tracking-tighter">₹{product.price}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest border-l pl-6 border-gray-200">
                  In Stock / <span className="text-green-600">Ships Ready</span>
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-500 leading-relaxed text-sm font-medium max-w-md">
                {product.description} This piece is a testament to traditional clay-work, 
                reimagined for the modern aesthetic. Hand-fired and painted by local artisans.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 pt-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-black text-white py-5 font-black tracking-[0.2em] text-xs hover:bg-[#ff3f6c] transition-all duration-300 shadow-xl active:scale-95"
                >
                  ADD TO BAG — ₹{product.price}
                </button>
                <button className="w-full border-2 border-black text-black py-5 font-black tracking-[0.2em] text-xs hover:bg-gray-50 transition-all">
                  SAVE TO WISHLIST
                </button>
              </div>

              {/* Trust Badges - Grid Style */}
              <div className="grid grid-cols-2 gap-px bg-gray-100 border border-gray-100 mt-10">
                <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-xl mb-1">🚚</span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Fast Delivery</span>
                </div>
                <div className="bg-white p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-xl mb-1">✨</span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Handcrafted Art</span>
                </div>
              </div>

              {/* Review Section - Minimalist Card */}
              <div className="mt-12">
                <h3 className="font-black text-[10px] mb-6 uppercase tracking-[0.3em] text-gray-300">Verified Feedback</h3>
                <div className="relative pl-6 border-l-4 border-[#ff3f6c]">
                  <p className="text-sm font-bold leading-relaxed text-gray-800">
                    "The quality is absolutely premium. The traditional touch in the design is exactly what I was looking for!"
                  </p>
                  <p className="text-[10px] text-gray-400 mt-3 font-black uppercase tracking-widest">— Sayan K., Kolkata</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested Products Section */}
        <div className="mt-32 pt-20 border-t border-gray-100">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">You May Also Like</h2>
              <p className="text-[10px] text-[#ff3f6c] font-black uppercase tracking-[0.2em] mt-1">Complete the look</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}