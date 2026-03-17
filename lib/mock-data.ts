import { Product, Order } from './types';

// Mock Products Data
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Classic Streetwear Hoodie',
    description: 'Premium quality hoodie perfect for street style',
    price: 89.99,
    category: 'hoodies',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    stock: 45,
    images: ['/images/hoodie-1.jpg', '/images/hoodie-2.jpg'],
    status: 'active',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Urban Cargo Pants',
    description: 'Multi-pocket cargo pants with adjustable fit',
    price: 79.99,
    category: 'pants',
    sizes: ['28', '30', '32', '34', '36', '38'],
    stock: 32,
    images: ['/images/cargo-1.jpg'],
    status: 'active',
    createdAt: '2026-01-20T10:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Graphic T-Shirt',
    description: 'Cotton t-shirt with modern street art design',
    price: 34.99,
    category: 'tees',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 2,
    images: ['/images/tshirt-1.jpg'],
    status: 'active',
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Canvas High-Top Sneakers',
    description: 'Comfortable canvas sneakers with durable sole',
    price: 99.99,
    category: 'sneakers',
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
    stock: 18,
    images: ['/images/sneakers-1.jpg', '/images/sneakers-2.jpg'],
    status: 'active',
    createdAt: '2026-01-25T10:00:00Z',
  },
  {
    id: 'prod-5',
    name: 'Wool Cap',
    description: 'Winter wool cap available in multiple colors',
    price: 39.99,
    category: 'accessories',
    sizes: ['One Size'],
    stock: 0,
    images: ['/images/cap-1.jpg'],
    status: 'inactive',
    createdAt: '2026-02-05T10:00:00Z',
  },
];

// Mock Orders Data
export const MOCK_ORDERS: Order[] = [
  {
    id: 'order-001',
    customer: {
      id: 'cust-1',
      name: 'John Doe',
      email: 'john@example.com',
    },
    items: [
      { product: { id: 'prod-1', name: 'Classic Streetwear Hoodie', category: 'hoodies', price: 89.99 }, quantity: 1, selectedSize: 'M', selectedColor: 'Black' },
      { product: { id: 'prod-3', name: 'Graphic T-Shirt', category: 'tees', price: 34.99 }, quantity: 2, selectedSize: 'L', selectedColor: 'White' },
    ],
    totalAmount: 159.97,
    status: 'pending',
    paymentStatus: 'completed',
    createdAt: '2026-02-20T08:30:00Z',
  },
  {
    id: 'order-002',
    customer: {
      id: 'cust-2',
      name: 'Jane Smith',
      email: 'jane@example.com',
    },
    items: [
      { product: { id: 'prod-2', name: 'Urban Cargo Pants', category: 'pants', price: 79.99 }, quantity: 1, selectedSize: '32', selectedColor: 'Black' },
    ],
    totalAmount: 79.99,
    status: 'processing',
    paymentStatus: 'completed',
    createdAt: '2026-02-20T09:15:00Z',
  },
  {
    id: 'order-003',
    customer: {
      id: 'cust-3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
    },
    items: [
      { product: { id: 'prod-4', name: 'Canvas High-Top Sneakers', category: 'sneakers', price: 99.99 }, quantity: 1, selectedSize: '10', selectedColor: 'White' },
    ],
    totalAmount: 99.99,
    status: 'shipped',
    paymentStatus: 'completed',
    createdAt: '2026-02-19T14:20:00Z',
  },
  {
    id: 'order-004',
    customer: {
      id: 'cust-4',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
    },
    items: [
      { product: { id: 'prod-1', name: 'Classic Streetwear Hoodie', category: 'hoodies', price: 89.99 }, quantity: 2, selectedSize: 'M', selectedColor: 'Black' },
      { product: { id: 'prod-5', name: 'Wool Cap', category: 'accessories', price: 39.99 }, quantity: 1, selectedSize: 'One Size', selectedColor: 'Red' },
    ],
    totalAmount: 219.97,
    status: 'delivered',
    paymentStatus: 'completed',
    createdAt: '2026-02-18T11:45:00Z',
  },
];

// Helper function to get inventory data from products
export const getInventoryFromProducts = () => {
  return MOCK_PRODUCTS.map((product) => ({
    productId: product.id,
    stock: product.stock,
    lastUpdated: product.createdAt,
  }));
};

// Helper function to calculate analytics
export const calculateAnalytics = (products: Product[], orders: Order[]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayOrders = orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    orderDate.setHours(0, 0, 0, 0);
    return orderDate.getTime() === today.getTime();
  });

  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const weekOrders = orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    return orderDate >= weekAgo;
  });

  const weeklyRevenue = weekOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  const pendingOrders = orders.filter((order) => order.status === 'pending').length;

  const lowStockItems = products.filter((product) => product.stock && product.stock < 5).length;

  // Calculate top selling products
  const productSales: Record<string, { name: string; sales: number }> = {};
  weekOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (!productSales[item.product.id]) {
        productSales[item.product.id] = { name: item.product.name, sales: 0 };
      }
      productSales[item.product.id].sales += item.quantity;
    });
  });

  const topSellingProducts = Object.entries(productSales)
    .map(([id, data]) => ({
      id,
      name: data.name,
      sales: data.sales,
    }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 3);

  return {
    todayRevenue,
    weeklyRevenue,
    todayOrders: todayOrders.length,
    totalProducts: products.length,
    pendingOrders,
    lowStockItems,
    topSellingProducts,
  };
};
