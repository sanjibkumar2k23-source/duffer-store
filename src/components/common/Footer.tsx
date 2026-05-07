"use client";

export default function Footer() {
  return (
    <footer className="bg-[#f9f8f6] border-t border-gray-200 pt-20 pb-10 px-[5%] mt-32">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Main Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Info - Taking more space */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-black tracking-tighter text-black">DUFFER<span className="text-[#ff3f6c]">.</span></h2>
            <p className="text-gray-500 text-base leading-relaxed max-w-sm">
              We bridge the gap between traditional craftsmanship and modern rebellion. 
              Each piece is a story of mud, fire, and soul.
            </p>
            <div className="flex gap-8 pt-4">
              <div className="group cursor-pointer">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-[#ff3f6c] transition-colors">Instagram</p>
                <div className="h-px w-0 group-hover:w-full bg-[#ff3f6c] transition-all duration-300"></div>
              </div>
              <div className="group cursor-pointer">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-[#ff3f6c] transition-colors">Facebook</p>
                <div className="h-px w-0 group-hover:w-full bg-[#ff3f6c] transition-all duration-300"></div>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-black text-[11px] uppercase mb-8 text-gray-400 tracking-[0.3em]">Shop</h3>
              <ul className="space-y-4 text-sm font-bold text-gray-900">
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Men Section</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Women Section</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Artistic Bits</li>
              </ul>
            </div>

            <div>
              <h3 className="font-black text-[11px] uppercase mb-8 text-gray-400 tracking-[0.3em]">Support</h3>
              <ul className="space-y-4 text-sm font-bold text-gray-900">
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Track Order</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Privacy Policy</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Shipping Info</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="font-black text-[11px] uppercase mb-8 text-gray-400 tracking-[0.3em]">Stay Updated</h3>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent border-b-2 border-gray-200 py-3 w-full text-sm outline-none focus:border-black transition-colors pb-4"
                />
                <button className="absolute right-0 bottom-4 text-[10px] font-black uppercase tracking-widest bg-black text-white px-4 py-2 hover:bg-[#ff3f6c] transition-colors">
                  Join
                </button>
              </div>
              <p className="text-[9px] text-gray-400 mt-4 leading-relaxed font-medium">
                *Sign up for early access to mud-jewelry drops and new harem prints.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Badges */}
        <div className="border-t border-gray-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-10 items-center">
             <span className="text-[10px] font-black text-gray-300 tracking-widest uppercase italic">#DufferVibe</span>
             <span className="text-[10px] font-black text-gray-300 tracking-widest uppercase italic">#PureArt</span>
          </div>
          
          <p className="text-gray-400 text-[10px] tracking-[0.4em] uppercase font-black text-center md:text-right">
            © 2026 DUFFER STORES. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}