"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/loading-spinner";

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "N/A";
  const delivery = searchParams.get("delivery") || "5-7 business days";

  return (
    <main className="mx-auto max-w-2xl px-4 sm:px-6 py-16 text-center">
      {/* Success icon */}
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-10 h-10 text-green-400"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
      <p className="text-neutral-400 mb-8">
        Thank you for shopping with StreetFit. Your order has been placed
        successfully.
      </p>

      {/* Order details card */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-left space-y-4 mb-8">
        <div className="flex justify-between">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider">
              Order Number
            </p>
            <p className="text-lg font-bold text-amber-400 mt-0.5">
              {orderId}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">
              Estimated Delivery
            </p>
            <p className="text-sm text-white mt-0.5">{delivery}</p>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-4 space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400/10 flex items-center justify-center shrink-0 mt-0.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4 text-amber-400"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <div>
              <p className="text-white font-medium">Order Processing</p>
              <p className="text-neutral-500 text-xs">
                We&apos;re preparing your items for shipment. You&apos;ll receive
                a confirmation email with tracking information soon.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center shrink-0 mt-0.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4 text-neutral-500"
              >
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <p className="text-neutral-500 font-medium">Shipping</p>
              <p className="text-neutral-600 text-xs">
                Your order will be shipped within 1-2 business days.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center shrink-0 mt-0.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4 text-neutral-500"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p className="text-neutral-500 font-medium">Delivery</p>
              <p className="text-neutral-600 text-xs">
                Expected arrival: {delivery}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/orders"
          className="px-6 py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors"
        >
          View Orders
        </Link>
        <Link
          href="/"
          className="px-6 py-3 border border-neutral-700 text-white font-medium text-sm rounded-lg hover:border-neutral-500 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<LoadingSpinner className="py-40" />}>
      <OrderConfirmationContent />
    </Suspense>
  );
}
