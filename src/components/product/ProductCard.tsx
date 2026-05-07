import Link from "next/link";

interface ProductProps {
  id: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
}

export default function ProductCard({ id, name, price, image, badge }: ProductProps) {
  return (
    <Link href={`/product/${id}`} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-sm bg-gray-100 aspect-[3/4]">
        {badge && (
          <span className="absolute top-2 left-2 bg-[#ff3f6c] text-white text-[10px] font-bold px-2 py-1 z-10">
            {badge}
          </span>
        )}
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      </div>
      <div className="mt-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Duffer Art</p>
        <p className="text-sm text-gray-700 truncate font-medium">{name}</p>
        <p className="text-sm font-bold mt-1 text-black">₹{price}</p>
      </div>
    </Link>
  );
}