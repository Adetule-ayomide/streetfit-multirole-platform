"use client";

import { useOrders } from "@/lib/hooks/useOrders";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

function getStatusBadge(
  status: "pending" | "processing" | "shipped" | "delivered" | "failed"
) {
  const statusConfig = {
    pending: {
      label: "Pending",
      colors: "bg-yellow-500/20 text-yellow-400",
    },
    processing: {
      label: "Processing",
      colors: "bg-blue-500/20 text-blue-400",
    },
    shipped: {
      label: "Shipped",
      colors: "bg-purple-500/20 text-purple-400",
    },
    delivered: {
      label: "Delivered",
      colors: "bg-green-500/20 text-green-400",
    },
    failed: {
      label: "Payment Failed",
      colors: "bg-red-500/20 text-red-400",
    },
  };
  return statusConfig[status];
}

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const { getOrder, isHydrated } = useOrders();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const order = getOrder(orderId);

  if (!mounted || !isHydrated) {
    return (
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-neutral-800 rounded w-48 mx-auto mb-4"></div>
          </div>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-12 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="w-16 h-16 text-neutral-600 mx-auto mb-4"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2 className="text-xl font-bold text-white mb-2">Order not found</h2>
          <p className="text-neutral-400 mb-6">
            We couldn't find this order. Please check the order number.
          </p>
          <Link
            href="/orders"
            className="inline-block px-6 py-3 bg-amber-400 text-black font-bold rounded-lg hover:bg-amber-300 transition-colors"
          >
            Back to Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <Link
        href="/orders"
        className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors mb-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="w-4 h-4"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Orders
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Order Details</h1>
        <p className="text-neutral-400">Order #{order.id}</p>
      </div>

      {/* Order Info Card */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Order Date
            </p>
            <p className="text-lg font-semibold text-white">
              {new Date(order.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Estimated Delivery
            </p>
            <p className="text-lg font-semibold text-white">
              {order.estimatedDeliveryDate}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
              Order Status
            </p>
            <span
              className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
                getStatusBadge(order.status).colors
              }`}
            >
              {getStatusBadge(order.status).label}
            </span>
          </div>
        </div>
      </div>

      {/* Failed Order Alert */}
      {order.status === "failed" && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 mb-8">
          <div className="flex gap-4">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-6 h-6 text-red-400"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-400 mb-1">
                Payment Failed
              </h3>
              <p className="text-red-300/90 text-sm mb-4">
                {order.failureReason ||
                  "Your payment could not be processed. Please try again with a different payment method."}
              </p>
              <Link
                href={`/checkout?retryOrder=${order.id}`}
                className="inline-block px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors text-sm"
              >
                Retry Payment
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Items */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 pb-4 last:pb-0 last:border-0 border-b border-neutral-800"
            >
              <div className="w-20 h-20 bg-neutral-800 rounded-lg overflow-hidden shrink-0">
                {item.product.images && item.product.images[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-white">{item.product.name}</h3>
                <p className="text-sm text-neutral-400 mt-1">
                  {item.product.brand}
                </p>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="text-neutral-400">
                    Size: <span className="text-white font-medium">{item.selectedSize}</span>
                  </span>
                  <span className="text-neutral-400">
                    Color:{" "}
                    <span
                      className="inline-block w-3 h-3 rounded-full ml-1 align-middle border border-neutral-600"
                      style={{
                        backgroundColor: item.product.colors?.find(
                          (c) => c.name === item.selectedColor
                        )?.hex,
                      }}
                    />
                  </span>
                  <span className="text-neutral-400">
                    Qty: <span className="text-white font-medium">{item.quantity}</span>
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-white">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
                <p className="text-xs text-neutral-500">
                  ${item.product.price.toFixed(2)} each
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Shipping Address</h2>
          <div className="space-y-2 text-neutral-300">
            <p className="font-medium text-white">
              {order.shipping?.firstName} {order.shipping?.lastName}
            </p>
            <p>{order.shipping?.address}</p>
            <p>
              {order.shipping?.city}, {order.shipping?.state}{" "}
              {order.shipping?.zipCode}
            </p>
            <p>{order.shipping?.country}</p>
            <p className="pt-2 border-t border-neutral-800 mt-2">
              {order.shipping?.phone}
            </p>
          </div>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Contact Information</h2>
          <div className="space-y-2 text-neutral-300">
            <p>
              <span className="text-neutral-500">Email:</span>{" "}
              <span className="text-white">{order.shipping?.email}</span>
            </p>
            <p>
              <span className="text-neutral-500">Phone:</span>{" "}
              <span className="text-white">{order.shipping?.phone}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-neutral-400">Subtotal</span>
            <span className="text-white">${order.subtotal?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">Shipping</span>
            <span className="text-white">${order.shipping_cost?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">Tax</span>
            <span className="text-white">${order.tax?.toFixed(2)}</span>
          </div>
          <div className="border-t border-neutral-800 pt-3 flex justify-between">
            <span className="font-bold text-white">Total</span>
            <span className="text-xl font-bold text-amber-400">
              ${order.totalAmount?.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
