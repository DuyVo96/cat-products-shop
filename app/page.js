"use client";

import { useState, useEffect } from "react";
import products from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const categories = [
    { id: "all", name: "All Products", emoji: "🐱" },
    { id: "food", name: "Food", emoji: "🍽️" },
    { id: "toys", name: "Toys", emoji: "🧸" },
    { id: "accessories", name: "Accessories", emoji: "🎀" },
  ];

  return (
    <div className="bg-gradient-to-b from-purple-50 via-pink-50 to-purple-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white py-24 overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-white">
              Welcome to Purrfect Shop
            </h1>
          </div>
          <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-2xl md:text-3xl mb-8 font-semibold">
              Premium Products for Your Beloved Cats
            </p>
          </div>
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-lg md:text-xl opacity-95 max-w-2xl mx-auto leading-relaxed">
              Discover our curated collection of high-quality cat food, engaging
              toys, and essential accessories to keep your feline friends happy
              and healthy.
            </p>
          </div>
          <div className={`mt-10 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-block animate-bounce">
              <svg className="w-8 h-8 mx-auto" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`px-7 py-4 rounded-full font-bold transition-all duration-300 flex items-center space-x-3 transform hover:-translate-y-1 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-2xl scale-110 animate-pulse"
                    : "bg-white text-gray-700 hover:shadow-xl hover:scale-110 shadow-lg"
                }`}
              >
                <span className="text-2xl animate-bounce">{category.emoji}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Product Count */}
          <div className="text-center mb-10">
            <p className="text-xl text-gray-700 font-semibold bg-white inline-block px-8 py-3 rounded-full shadow-lg">
              ✨ Showing {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""} ✨
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* No Products Message */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-2xl font-semibold">
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
