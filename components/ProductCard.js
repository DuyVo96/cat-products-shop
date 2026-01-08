import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case "food":
        return "bg-gradient-to-r from-green-100 to-emerald-100 text-green-800";
      case "toys":
        return "bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800";
      case "accessories":
        return "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer h-full flex flex-col transform hover:-translate-y-2 hover:scale-105 border-2 border-transparent hover:border-purple-200">
        {/* Product Image */}
        <div className="relative h-64 w-full bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transform group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Product Info */}
        <div className="p-5 flex-1 flex flex-col bg-gradient-to-b from-white to-purple-50/30">
          {/* Category Badge */}
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 w-fit shadow-md transform group-hover:scale-110 transition-transform duration-300 ${getCategoryColor(
              product.category
            )}`}
          >
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>

          {/* Product Name */}
          <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors duration-300">
            {product.name}
          </h3>

          {/* Product Description */}
          <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Button */}
          <div className="flex items-center justify-between mt-auto">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
              ${product.price.toFixed(2)}
            </span>
            <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:from-purple-700 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-xl transform group-hover:scale-110 hover:animate-pulse">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
