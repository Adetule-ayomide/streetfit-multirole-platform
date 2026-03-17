"use client";

import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";
import { useState } from "react";

export default function Header() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black text-white border-b border-neutral-800">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 h-16">
        {/* Logo */}
        <Link href="/" className="text-xl font-black tracking-tighter uppercase">
          Street<span className="text-amber-400">Fit</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Shop
          </Link>
          <Link
            href="/?category=hoodies"
            className="hover:text-amber-400 transition-colors"
          >
            Hoodies
          </Link>
          <Link
            href="/?category=sneakers"
            className="hover:text-amber-400 transition-colors"
          >
            Sneakers
          </Link>
          <Link
            href="/?category=jackets"
            className="hover:text-amber-400 transition-colors"
          >
            Jackets
          </Link>
          <Link
            href="/orders"
            className="hover:text-amber-400 transition-colors"
          >
            Orders
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link
            href="/cart"
            className="relative hover:text-amber-400 transition-colors"
            aria-label="Shopping cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-400 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-6 h-6"
            >
              {mobileOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-neutral-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link
            href="/"
            className="py-2 hover:text-amber-400 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Shop All
          </Link>
          <Link
            href="/?category=hoodies"
            className="py-2 hover:text-amber-400 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Hoodies
          </Link>
          <Link
            href="/?category=sneakers"
            className="py-2 hover:text-amber-400 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Sneakers
          </Link>
          <Link
            href="/?category=jackets"
            className="py-2 hover:text-amber-400 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Jackets
          </Link>
          <Link
            href="/orders"
            className="py-2 hover:text-amber-400 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Orders
          </Link>
        </nav>
      )}
    </header>
  );
}
