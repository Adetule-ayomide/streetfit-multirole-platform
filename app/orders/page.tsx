"use client";

import { useOrders } from "@/lib/hooks/useOrders";
import Link from "next/link";
import { useEffect, useState } from "react";

type OrderTab = "active" | "past";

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

export default function OrdersPage() {
  const { orders, isHydrated } = useOrders();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<OrderTab>("active");

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeOrders = orders.filter(
    (order) => order.status === "pending" ||  order.status === "processing" || order.status === "shipped"
  );
  const pastOrders = orders.filter(
    (order) => order.status === "delivered" || order.status === "failed"
  ); 

  const displayedOrders = activeTab === "active" ? activeOrders : pastOrders;

  console.log(displayedOrders);
  if (!mounted || !isHydrated) {
    return (
      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-neutral-800 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-neutral-800 rounded w-64 mx-auto"></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Your Orders</h1>
        <p className="text-neutral-400">View and manage your order history</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-12 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="w-16 h-16 text-neutral-600 mx-auto mb-4"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <h2 className="text-xl font-bold text-white mb-2">No orders yet</h2>
          <p className="text-neutral-400 mb-6">You haven't placed any orders yet.</p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-amber-400 text-black font-bold rounded-lg hover:bg-amber-300 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Tab buttons */}
          <div className="flex gap-4 mb-8 border-b border-neutral-800">
            <button
              onClick={() => setActiveTab("active")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "active"
                  ? "border-amber-400 text-amber-400"
                  : "border-transparent text-neutral-400 hover:text-white"
              }`}
            >
              Ongoing Orders
              {activeOrders.length > 0 && (
                <span className="ml-2 inline-block px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                  {activeOrders.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "past"
                  ? "border-amber-400 text-amber-400"
                  : "border-transparent text-neutral-400 hover:text-white"
              }`}
            >
              Completed Orders
              {pastOrders.length > 0 && (
                <span className="ml-2 inline-block px-2 py-0.5 bg-neutral-700 text-neutral-300 text-xs rounded-full">
                  {pastOrders.length}
                </span>
              )}
            </button>
          </div>

          {/* Orders list */}
          {displayedOrders.length === 0 ? (
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-12 text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-16 h-16 text-neutral-600 mx-auto mb-4"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <h2 className="text-xl font-bold text-white mb-2">
                No {activeTab === "active" ? "ongoing" : "completed"} orders
              </h2>
              <p className="text-neutral-400">
                {activeTab === "active"
                  ? "You don't have any ongoing orders at the moment."
                  : "You don't have any completed orders yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {displayedOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="block"
                >
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-colors cursor-pointer">
                    <div className="flex flex-row items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                          Order Number
                        </p>
                        <p className="text-lg font-bold text-amber-400">
                          {order.id}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                          Order Date
                        </p>
                        <p className="text-white">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                          Items
                        </p>
                        <p className="text-white">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                          item
                          {order.items.reduce((sum, item) => sum + item.quantity, 0) !==
                          1
                            ? "s"
                            : ""}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                          Total
                        </p>
                        <p className="text-lg font-bold text-white">
                          ${order?.totalAmount?.toFixed(2)}
                        </p>
                      </div>

                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          className="w-5 h-5 text-neutral-500"
                        >
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center justify-between">
                      <p className="text-sm text-neutral-400">
                        Shipping to: {order.shipping?.city}, {order.shipping?.state}{" "}
                        {order.shipping?.zipCode}
                      </p>
                      <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                          getStatusBadge(order.status).colors
                        }`}
                      >
                        {getStatusBadge(order.status).label}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
