import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section - Height aur Alignment adjust ki hai */}
<section className="relative h-[70vh] w-full flex items-start bg-[#f5f5f6] overflow-hidden pt-20 md:pt-32">
  
  {/* Background Image Container (Isme object-top zaroori hai) */}
  <div className="absolute inset-0 z-0">
    <img 
      src="/hero-art.jpg" 
      alt="Artisanal Model" 
      className="w-full h-full object-cover object-top" 
    />
    <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/10 to-transparent"></div>
  </div>

  {/* Content - items-start ki wajah se ye ab upar se start hoga */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
    <div className="max-w-xl">
      {/* Text size chota aur tight spacing */}
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-black mb-2 uppercase leading-[1]">
        Unfiltered <br /> Art.
      </h1>
      
      <p className="text-gray-700 text-sm md:text-base mb-8 max-w-[280px] font-semibold italic">
        Traditional Mud Ornaments & Artisanal Harem Pants for the Bold.
      </p>
      
      <button className="bg-[#ff3f6c] text-white px-8 py-3 font-bold text-[10px] tracking-[0.2em] hover:bg-black transition-all shadow-lg">
        SHOP THE COLLECTION
      </button>
    </div>
  </div>
</section>

      {/* Main Content Area - Sidebar + Grid */}
      <div className="max-w-7xl mx-auto py-20 px-5">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* LEFT SIDEBAR - Filter Options */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-10">
              <div className="border border-gray-100 p-6 bg-white shadow-sm rounded-sm">
                <h3 className="text-xs font-black uppercase tracking-widest mb-6 border-b pb-2">Filter By</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-3 tracking-tighter">Category</h4>
                    <ul className="text-sm space-y-2 font-medium text-gray-700">
                      <li className="cursor-pointer hover:text-[#ff3f6c] transition-colors">All Items</li>
                      <li className="cursor-pointer hover:text-[#ff3f6c] transition-colors">Clay Jewelry</li>
                      <li className="cursor-pointer hover:text-[#ff3f6c] transition-colors">Harem Pants</li>
                      <li className="cursor-pointer hover:text-[#ff3f6c] transition-colors">Wall Decor</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-3 tracking-tighter">Price Range</h4>
                    <input type="range" className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#ff3f6c]" />
                    <div className="flex justify-between text-[10px] mt-2 font-bold text-gray-500">
                      <span>₹0</span>
                      <span>₹5000+</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex items-start gap-3 px-2">
                <div className="w-2 h-2 mt-1 bg-[#ff3f6c] rounded-full animate-pulse"></div>
                <p className="text-[10px] text-gray-400 leading-relaxed italic flex-1">
                  *Each piece is handcrafted with love and mud in small batches.
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT SIDE - Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-end mb-12 border-b border-gray-100 pb-4">
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter text-gray-900">
                  New Arrivals
                </h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1">
                  Latest handcrafted drops
                </p>
              </div>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                {PRODUCTS.length} Items Found
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {PRODUCTS.map((product) => (
                <ProductCard 
                  key={product.id} 
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  badge={product.badge}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}