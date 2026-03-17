"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { fetchProductBySlug, fetchRelatedProducts } from "@/lib/api";
import { useCart } from "@/lib/hooks/useCart";
import ProductCard from "@/components/product-card";
import LoadingSpinner from "@/components/loading-spinner";
import ErrorMessage from "@/components/error-message";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const p = await fetchProductBySlug(slug);
        if (!p) {
          setError("Product not found.");
          return;
        }
        setProduct(p);
        setSelectedSize(p.sizes ? p.sizes[0] : "");
        setSelectedColor(p.colors ? p.colors[0]?.name : "");
        setActiveImage(0);

        const rel = await fetchRelatedProducts(p.category, p.id);
        setRelated(rel);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load product."
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) return <LoadingSpinner className="py-40" />;
  if (error) return <ErrorMessage message={error} onRetry={() => router.refresh()} />;
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-neutral-500 mb-6">
        <Link href="/" className="hover:text-white transition-colors">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/?category=${product.category}`}
          className="hover:text-white transition-colors capitalize"
        >
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* ── Images ── */}
        <div className="space-y-3">
          <div className="relative aspect-6/3 lg:aspect-4/5 rounded-xl overflow-hidden bg-neutral-800">
            <Image
              src={ product.images && product.images[activeImage] ? product.images[activeImage] : "/images/No-image.svg.png"}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                    i === activeImage
                      ? "border-amber-400"
                      : "border-transparent hover:border-neutral-600"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Details ── */}
        <div className="flex flex-col">
          <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">
            {product.brand}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 text-sm mb-4">
            <span className="text-amber-400">
              {"★".repeat(Math.round(product.rating ?? 0))}
              {"☆".repeat(5 - Math.round(product.rating ?? 0))}
            </span>
            <span className="text-neutral-400">
              {product.rating ?? 0} ({product.reviewCount ?? 0} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-neutral-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-sm text-red-400 font-semibold">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-neutral-300 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Size selector */}
          <div className="mb-5">
            <label className="text-sm font-medium text-white mb-2 block">
              Size
            </label>
            <div className="flex flex-wrap gap-2">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-12 px-3 py-2 text-sm rounded-lg border transition-colors ${
                    selectedSize === size
                      ? "bg-amber-400 text-black border-amber-400 font-semibold"
                      : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color selector */}
          <div className="mb-6">
            <label className="text-sm font-medium text-white mb-2 block">
              Color — {selectedColor}
            </label>
            <div className="flex gap-2">
              {product.colors?.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  className={`w-9 h-9 rounded-full border-2 transition-all ${
                    selectedColor === color.name
                      ? "border-amber-400 scale-110"
                      : "border-transparent hover:border-neutral-500"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`w-full py-3.5 rounded-lg font-bold text-sm transition-colors ${
              addedToCart
                ? "bg-green-500 text-white cursor-default"
                : "bg-amber-400 text-black hover:bg-amber-300"
            }`}
          >
            {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
          </button>

          {/* Details list */}
          <div className="mt-8 border-t border-neutral-800 pt-6">
            <h3 className="text-sm font-semibold text-white mb-3">
              Product Details
            </h3>
            <ul className="space-y-2">
              {product.details?.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-neutral-400"
                >
                  <span className="text-amber-400 mt-0.5">•</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-white mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
