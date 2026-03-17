"use client";

import { ProductFilters, CATEGORIES, Category } from "@/lib/types";

interface ProductFiltersBarProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
  resultCount: number;
}

export default function ProductFiltersBar({
  filters,
  onChange,
  resultCount,
}: ProductFiltersBarProps) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500"
        >
          <circle cx={11} cy={11} r={8} />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onChange({ ...filters, category: "all" })}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filters.category === "all"
                ? "bg-amber-400 text-black border-amber-400"
                : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() =>
                onChange({ ...filters, category: cat.value as Category })
              }
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filters.category === cat.value
                  ? "bg-amber-400 text-black border-amber-400"
                  : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={filters.sortBy}
          onChange={(e) =>
            onChange({
              ...filters,
              sortBy: e.target.value as ProductFilters["sortBy"],
            })
          }
          className="ml-auto px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
        >
          <option value="newest">Newest</option>
          <option value="popular">Most Popular</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      {/* Result count */}
      <p className="text-xs text-neutral-500">
        {resultCount} product{resultCount !== 1 ? "s" : ""} found
      </p>
    </div>
  );
}
