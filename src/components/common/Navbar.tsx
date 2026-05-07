"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect for premium "Glassmorphism" feel
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        isScrolled 
        ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-3" 
        : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        
        {/* Left: Navigation Links (Hidden on mobile for premium look) */}
        <div className="hidden md:flex gap-8 items-center text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Link href="/" className="hover:text-black transition-colors">Collection</Link>
          <Link href="/" className="hover:text-black transition-colors">New Drops</Link>
        </div>

        {/* Center: Brand Identity */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-3xl font-black tracking-[-0.08em] uppercase">
            Duffer<span className="text-[#ff3f6c]">.</span>
          </Link>
        </div>

        {/* Right: Actions (Cart & Profile) */}
        <div className="flex items-center gap-6">
          {/* Wishlist Placeholder */}
          <button className="hidden md:block text-gray-400 hover:text-black transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Bag with Dynamic Badge */}
          <Link href="/bag" className="group relative flex items-center gap-2 p-2">
            <div className="relative">
              <svg 
                className="w-6 h-6 text-gray-900 group-hover:text-[#ff3f6c] transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#ff3f6c] text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full animate-in fade-in zoom-in duration-300">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden md:block text-[11px] font-bold uppercase tracking-widest text-gray-900 mt-1">
              Bag
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}