"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-neutral-400 border-t border-neutral-800 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-lg font-black tracking-tighter uppercase mb-3">
              Street<span className="text-amber-400">Fit</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Premium streetwear for the culture. Bold designs, quality
              materials, and a community that moves different.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
              Shop
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/?category=hoodies" className="hover:text-white transition-colors">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/?category=tees" className="hover:text-white transition-colors">
                  Tees
                </Link>
              </li>
              <li>
                <Link href="/?category=pants" className="hover:text-white transition-colors">
                  Pants
                </Link>
              </li>
              <li>
                <Link href="/?category=sneakers" className="hover:text-white transition-colors">
                  Sneakers
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
              Help
            </h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">FAQ</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Shipping</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Returns</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Contact</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
              Stay Connected
            </h4>
            <p className="text-sm mb-3">Get drops & exclusive offers first.</p>
            <form
              className="flex"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-l-md text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-400 text-black font-semibold text-sm rounded-r-md hover:bg-amber-300 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-800 text-center text-xs">
          &copy; {new Date().getFullYear()} StreetFit. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
