"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Product, ProductFilters, Category } from "@/lib/types";
import { fetchProducts } from "@/lib/api";
import ProductCard from "@/components/product-card";
import ProductFiltersBar from "@/components/product-filters";
import LoadingSpinner from "@/components/loading-spinner";
import ErrorMessage from "@/components/error-message";

function HomeContent() {
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<ProductFilters>({
    search: "",
    category: (searchParams.get("category") as Category) || "all",
    priceRange: [0, 500],
    sortBy: "newest",
  });

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts(filters);
      setProducts(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Sync URL param changes
  useEffect(() => {
    const cat = searchParams.get("category") as Category | null;
    if (cat && cat !== filters.category) {
      setFilters((f) => ({ ...f, category: cat }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">

      {/* Hero banner */}
      <section className="mb-10 rounded-2xl overflow-hidden bg-linear-to-br from-neutral-900 to-neutral-800 border border-neutral-800">
        <div className="px-6 sm:px-10 py-12 sm:py-16">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-2">
            New Season Drop
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4">
            Wear the Street.
            <br />
            Own the Culture.
          </h1>
          <p className="text-neutral-400 max-w-lg mb-6">
            Premium streetwear crafted for those who move different. Explore the
            latest drops in hoodies, sneakers, jackets and more.
          </p>
          <button
            onClick={() =>
              window.scrollTo({ top: 400, behavior: "smooth" })
            }
            className="px-6 py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors"
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* Filters */}
      <ProductFiltersBar
        filters={filters}
        onChange={setFilters}
        resultCount={products.length}
      />

      {/* Product grid */}
      <section className="mt-6">
        {loading ? (
          <LoadingSpinner className="py-20" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadProducts} />
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-neutral-400 text-lg">No products found.</p>
            <p className="text-neutral-600 text-sm mt-1">
              Try adjusting your filters or search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<LoadingSpinner className="py-40" />}>
      <HomeContent />
    </Suspense>
  );
}
