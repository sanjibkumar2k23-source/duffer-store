"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);

  // Calculate Total
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handlePayment = () => {
    if (cart.length === 0) return alert("Bhai, cart toh khali hai!");
    
    setIsProcessing(true);

    // Fake Payment Delay (2 seconds)
    setTimeout(() => {
      setIsProcessing(false);
      setIsOrdered(true);
      clearCart(); // Cart khali kar do order ke baad
    }, 2500);
  };

  // Order hone ke baad 4 seconds mein redirect
  useEffect(() => {
    if (isOrdered) {
      const timer = setTimeout(() => {
        router.push("/");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isOrdered, router]);

  if (isOrdered) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#f9f8f6] px-5">
        <div className="text-center space-y-6">
          <div className="text-6xl animate-bounce">📦</div>
          <h1 className="text-5xl font-black uppercase tracking-tighter">Order Placed!</h1>
          <p className="text-gray-500 font-bold tracking-widest uppercase text-xs">
            Art is on its way to your home.
          </p>
          <div className="pt-10">
            <p className="text-[10px] text-gray-400 animate-pulse uppercase tracking-[0.3em]">
              Redirecting to Home in 4 seconds...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-20 pb-10 px-[5%]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-black uppercase tracking-tighter mb-12 border-b-4 border-black inline-block">Checkout</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left: Shipping Info */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Shipping Details</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-black transition-colors" />
              <input type="text" placeholder="Shipping Address" className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-black transition-colors" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="border-b-2 border-gray-100 py-3 outline-none focus:border-black transition-colors" />
                <input type="text" placeholder="Pincode" className="border-b-2 border-gray-100 py-3 outline-none focus:border-black transition-colors" />
              </div>
            </div>

            <div className="pt-10">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Payment Method</h3>
              <div className="border-2 border-black p-4 flex items-center justify-between">
                <span className="font-bold text-sm uppercase">Direct Checkout (Mock)</span>
                <div className="flex gap-2">
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="bg-[#f9f8f6] p-8 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Your Bag</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-4">
                      <img src={item.image} className="w-12 h-12 object-cover grayscale" />
                      <span className="text-xs font-bold uppercase truncate max-w-[120px]">{item.name}</span>
                    </div>
                    <span className="text-xs font-mono font-bold">₹{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-black pt-6 space-y-2">
              <div className="flex justify-between font-bold text-sm">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-2xl font-black pt-4">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full py-5 mt-6 font-black tracking-[0.2em] text-xs transition-all uppercase shadow-xl ${
                  isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-black text-white hover:bg-[#ff3f6c]"
                }`}
              >
                {isProcessing ? "Processing Art..." : "Complete Payment"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}