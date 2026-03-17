import { Product, ProductFilters, Category } from "./types";
import { products } from "./products";

/**
 * Simulates network latency for a realistic loading experience.
 */
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

/**
 * Fetch all products with optional filters.
 * This acts as our mock REST API layer — swap with a real API later.
 */
export async function fetchProducts(
  filters?: Partial<ProductFilters>
): Promise<Product[]> {
  await delay(400); // simulate network

  let result = [...products];

  if (filters) {
    // Search
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          (product.brand && product.brand.toLowerCase().includes(query)) ||
          (product.description && product.description.toLowerCase().includes(query)) ||
          (product.tags && product.tags.some((t) => t.toLowerCase().includes(query)))
      );
    }

    // Category
    if (filters.category && filters.category !== "all") {
      result = result.filter((product) => product.category === filters.category);
    }

    // Price range
    if (filters.priceRange) {
      result = result.filter(
        (product) =>
          product.price >= filters.priceRange![0] &&
          product.price <= filters.priceRange![1]
      );
    }

    // Sort
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "price-asc":
          result.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          result.sort((a, b) => b.price - a.price);
          break;
        case "popular":
          result.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
          break;
        case "newest":
        default:
          // keep original order (newest first)
          break;
      }
    }
  }

  return result;
}

/**
 * Fetch a single product by slug.
 */
export async function fetchProductBySlug(
  slug: string
): Promise<Product | null> {
  await delay(300);
  return products.find((p) => p.slug === slug) ?? null;
}

/**
 * Fetch products by category — used for "You may also like" sections.
 */
export async function fetchRelatedProducts(
  category: Category,
  excludeId: string,
  limit = 4
): Promise<Product[]> {
  await delay(200);
  return products
    .filter((p) => p.category === category && p.id !== excludeId)
    .slice(0, limit);
}

/**
 * Mock order submission — always succeeds after a short delay.
 */
export async function submitOrder(orderData: {
  items: { productId: string; quantity: number; size: string; color: string }[];
  shipping: Record<string, string>;
  payment: Record<string, string>;
}): Promise<{ orderId: string; estimatedDelivery: string }> {
  await delay(1200); // simulate payment processing

  // 5% chance of a mock failure to exercise error handling
  if (Math.random() < 0.05) {
    throw new Error("Payment processing failed. Please try again.");
  }

  return {
    orderId: `SF-${Date.now().toString(36).toUpperCase()}`,
    estimatedDelivery: new Date(Date.now() + 7 * 86_400_000)
      .toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
  };
}
