import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 hover:border-neutral-600 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-neutral-800">
        <Image
          src={product.images && product.images[0] ? product.images[0] : "/public/images/No-Image.svg.png"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              -{discount}%
            </span>
          )}
          {product.tags && product.tags.includes("new-arrival") && (
            <span className="bg-amber-400 text-black text-xs font-bold px-2 py-0.5 rounded">
              NEW
            </span>
          )}
          {product.tags && product.tags.includes("limited-edition") && (
            <span className="bg-purple-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              LIMITED
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-white truncate group-hover:text-amber-400 transition-colors">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-white font-bold">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-neutral-500 text-sm line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        {/* Rating */}
        <div className="mt-2 flex items-center gap-1 text-xs text-neutral-400">
          <span className="text-amber-400">★</span>
          <span>{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
      </div>
    </Link>
  );
}
