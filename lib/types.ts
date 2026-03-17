// ─── Product Types ───────────────────────────────────────────────────────────

export interface Product {
  id: string; 
  name: string; 
  slug?: string;
  brand?: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description?: string;
  details?: string[];
  sizes?: string[]; 
  colors?: ColorOption[];
  images?: string[];
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
  stock?: number;
  status?: string;
  createdAt?: string;
  tags?: string[];
}

export interface ColorOption {
  name: string;
  hex: string;
}

export type Category =
  | "hoodies"
  | "tees"
  | "pants"
  | "jackets"
  | "sneakers"
  | "accessories";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "hoodies", label: "Hoodies" },
  { value: "tees", label: "Tees" },
  { value: "pants", label: "Pants" },
  { value: "jackets", label: "Jackets" },
  { value: "sneakers", label: "Sneakers" },
  { value: "accessories", label: "Accessories" },
];

// ─── Cart Types ──────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

// ─── Checkout / Order Types ──────────────────────────────────────────────────

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  shipping?: ShippingInfo;
  subtotal?: number;
  shipping_cost?: number;
  tax?: number;
  totalAmount: number;
  createdAt: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "failed";
  estimatedDeliveryDate?: string;
  paymentStatus?: 'completed' | 'pending' | 'failed';
  failureReason?: string;
}

// ─── Filter Types ────────────────────────────────────────────────────────────

export interface ProductFilters {
  search: string;
  category: Category | "all";
  priceRange: [number, number];
  sortBy: "newest" | "price-asc" | "price-desc" | "popular";
}

// ─── Manager Types ───────────────────────────────────────────────────────────

export interface Manager {
  id: string;
  name: string;
  email: string;
  role: 'manager';
  status: 'active' | 'inactive';
  lastLogin?: string;
  createdAt: string;
}

// ─── Activity Log Types ──────────────────────────────────────────────────────

export type ActivityAction =
  | 'product_created'
  | 'product_updated'
  | 'product_deleted'
  | 'order_created'
  | 'order_updated'
  | 'order_cancelled'
  | 'stock_adjusted'
  | 'manager_created'
  | 'manager_updated'
  | 'manager_deactivated'
  | 'settings_updated';

export interface ActivityLog {
  id: string;
  action: ActivityAction;
  performedBy: string;
  role: 'admin' | 'manager';
  timestamp: string;
  metadata?: Record<string, any>;
  description: string;
}

// ─── Financial Analytics Types ───────────────────────────────────────────────

export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface FinancialSummary {
  totalRevenue: number;
  todayRevenue: number;
  monthRevenue: number;
  averageOrderValue: number;
  monthlyRevenue: RevenueData[];
  weeklyRevenue: RevenueData[];
  topProducts: Array<{
    id: string;
    name: string;
    revenue: number;
    unitsSold: number;
  }>;
  revenueByCategory: Array<{
    category: string;
    revenue: number;
  }>;
}

// ─── System Settings Types ───────────────────────────────────────────────────

export interface SystemSettings {
  storeName: string;
  logo?: string;
  taxRate: number;
  currency: string;
  maintenanceMode: boolean;
  categories: Category[];
}
