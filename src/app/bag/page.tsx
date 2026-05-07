"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function BagPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-5">
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Your bag is empty</h2>
        <p className="text-gray-500 mb-8 font-medium">Add some unfiltered art to your collection.</p>
        <Link href="/" className="bg-black text-white px-10 py-4 font-bold text-xs tracking-widest uppercase hover:bg-[#ff3f6c] transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-2xl font-black uppercase tracking-tighter mb-10 border-b pb-4">
        Shopping Bag <span className="text-gray-400 ml-2">({cartCount} Items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 border p-4 rounded-sm relative group">
              <div className="w-24 h-32 bg-gray-100 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-sm" />
              </div>
              
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-black uppercase text-sm tracking-tight">{item.name}</h3>
                  <p className="text-gray-400 text-[10px] font-bold uppercase mt-1">Duffer Originals</p>
                  <p className="font-mono font-bold mt-2 text-lg">₹{item.price}</p>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center border border-gray-200">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-3 py-1 hover:bg-gray-100 font-bold border-r">-</button>
                    <span className="px-4 py-1 text-xs font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-3 py-1 hover:bg-gray-100 font-bold border-l">+</button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-[10px] font-bold text-red-500 uppercase tracking-widest hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Price Summary */}
        <div className="bg-[#f5f5f6] p-8 h-fit rounded-sm">
          <h2 className="font-black uppercase text-xs tracking-[0.2em] mb-6 text-gray-500">Order Summary</h2>
          
          <div className="space-y-4 border-b pb-6">
            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>Bag Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600 uppercase text-xs font-bold font-mono">FREE</span>
            </div>
            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>Vibe Tax</span>
              <span>₹0</span>
            </div>
          </div>

          <div className="flex justify-between py-6">
            <span className="font-black uppercase text-sm">Amount Payable</span>
            <span className="font-black text-xl font-mono">₹{cartTotal}</span>
          </div>

          <Link href="/checkout" className="block w-full bg-[#ff3f6c] text-white text-center py-4 font-bold text-xs tracking-widest uppercase hover:bg-black transition-all">
            Proceed to Checkout
          </Link>
          
          <p className="text-[10px] text-gray-400 mt-6 text-center font-bold uppercase tracking-widest">
            🛡️ 100% Safe & Secure Payments
          </p>
        </div>
      </div>
    </div>
  );
}