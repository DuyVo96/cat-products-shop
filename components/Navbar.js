"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white shadow-2xl sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="text-3xl transform group-hover:scale-125 transition-transform duration-300 animate-bounce">🐱</span>
            <span className="text-xl font-bold group-hover:text-pink-200 transition-colors duration-300">Purrfect Shop</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="relative hover:text-purple-200 transition-all duration-300 font-semibold group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-200 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/#products"
              className="relative hover:text-purple-200 transition-all duration-300 font-semibold group"
            >
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-200 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <button className="bg-white text-purple-600 px-5 py-2 rounded-full font-bold hover:bg-purple-100 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-110 hover:animate-pulse">
              <span className="text-xl">🛒</span>
              <span>Cart (0)</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 hover:bg-white/20 rounded-lg transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-fade-in">
            <Link
              href="/"
              className="block py-2 hover:text-purple-200 transition-colors duration-200 font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/#products"
              className="block py-2 hover:text-purple-200 transition-colors duration-200 font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <button className="w-full bg-white text-purple-600 px-4 py-2 rounded-full font-bold hover:bg-purple-100 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg">
              <span>🛒</span>
              <span>Cart (0)</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
