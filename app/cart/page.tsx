"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";

export default function CartPage() {
  const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();

  const shippingCost = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-neutral-800 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="w-10 h-10 text-neutral-500"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">
          Your cart is empty
        </h1>
        <p className="text-neutral-400 mb-6">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors"
        >
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">
        Shopping Cart ({itemCount} item{itemCount !== 1 ? "s" : ""})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const key = `${item.product.id}-${item.selectedSize}-${item.selectedColor}`;
            return (
              <div
                key={key}
                className="flex gap-4 bg-neutral-900 border border-neutral-800 rounded-xl p-4"
              >
                {/* Image */}
                <Link
                  href={`/product/${item.product.slug}`}
                  className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-neutral-800"
                >
                  <Image
                    src={item.product.images && item.product.images.length > 0 ? item.product.images[0] : "/public/images/No-Image.svg.png"}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="text-sm font-semibold text-white hover:text-amber-400 transition-colors line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Size: {item.selectedSize} &middot; Color:{" "}
                    {item.selectedColor}
                  </p>
                  <p className="text-sm font-bold text-white mt-2">
                    ${item.product.price.toFixed(2)}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity - 1
                        )
                      }
                      className="w-8 h-8 rounded-lg border border-neutral-700 text-white flex items-center justify-center hover:border-neutral-500 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="text-sm text-white w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity + 1
                        )
                      }
                      className="w-8 h-8 rounded-lg border border-neutral-700 text-white flex items-center justify-center hover:border-neutral-500 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                    <button
                      onClick={() =>
                        removeItem(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                      className="ml-auto text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Shipping</span>
              <span className="text-white">
                {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Tax (est.)</span>
              <span className="text-white">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-neutral-800 pt-3 flex justify-between text-white font-bold text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {subtotal < 100 && (
            <p className="text-xs text-amber-400 mt-3">
              Add ${(100 - subtotal).toFixed(2)} more for free shipping!
            </p>
          )}

          <Link
            href="/checkout"
            className="block mt-5 text-center w-full py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/"
            className="block mt-2 text-center text-sm text-neutral-400 hover:text-white transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
