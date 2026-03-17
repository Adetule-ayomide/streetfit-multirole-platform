# StreetFit — Premium Streetwear E-Commerce

A full-featured streetwear shopping web application built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Redux Toolkit**. Users can browse products, search & filter, view details, manage a cart, and complete a mock checkout flow. Includes a fully-functional **Store Manager role** for handling day-to-day operations.

---

## 🛍️ Customer Features

| Feature | Description |
|---|---|
| **Product Listing** | Responsive grid with product cards showing images, prices, ratings & badges |
| **Search & Filter** | Real-time search, category pills, sort by price / popularity / newest |
| **Product Detail** | Image gallery, size & color selectors, "You May Also Like" section |
| **Cart** | Add / remove items, quantity controls, order summary with tax & shipping |
| **Checkout** | Two-step form (shipping → payment) with field validation |
| **Order Confirmation** | Success screen with order number and estimated delivery |
| **Persistent Cart** | Cart state saved to `localStorage` and rehydrated on reload |
| **Loading & Error States** | Spinner during API calls, error message with retry button |
| **Responsive Design** | Mobile-first layout with responsive grid & mobile nav menu |

---

## 🧑🏽‍💼 Manager Features

**Full Store Management Dashboard** — [See detailed docs](./MANAGER_ROLE.md)

| Feature | Description |
|---|---|
| **Dashboard** | Real-time metrics: today's revenue, pending orders, low stock alerts |
| **Product Management** | Add, edit, delete products with validation (name, price, stock, sizes) |
| **Order Management** | View all orders, filter by status, update order status (pending → delivered) |
| **Inventory Control** | Monitor stock levels, adjust stock (set/add/reduce), low stock warnings |
| **Sales Analytics** | Daily & weekly revenue, top-selling products, order status breakdown |
| **Role Protection** | Protected routes, mock authentication, demo credentials |

### Manager Login
- **URL**: `/manager/login`
- **Demo Email**: `manager@streetfit.com`
- **Demo Password**: `demo123`
- Or click "Manager Login" on the homepage

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** React Context API + `useReducer`
- **Data:** Mock REST API layer (`lib/api.ts`) with simulated latency
- **Cart Persistence:** `localStorage`

## Project Structure

```
app/
  layout.tsx             # Root layout with CartProvider, Header & Footer
  page.tsx               # Home / product listing with search & filters
  globals.css            # Global styles (dark theme)
  cart/page.tsx           # Cart screen with quantity controls
  checkout/page.tsx       # Two-step checkout with form validation
  order-confirmation/page.tsx  # Mock order success screen
  product/[slug]/page.tsx # Product detail page

components/
  header.tsx             # Sticky header with nav & cart badge
  footer.tsx             # Site footer with links & newsletter
  product-card.tsx       # Product grid card component
  product-filters.tsx    # Search bar, category pills & sort dropdown
  loading-spinner.tsx    # Reusable spinner
  error-message.tsx      # Error display with retry

lib/
  types.ts               # TypeScript types & interfaces
  products.ts            # Mock product catalogue (12 items)
  api.ts                 # Mock API functions with simulated latency
  cart-context.tsx        # Cart context provider (Context + useReducer)
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build && npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## User Flow

1. **Browse** — land on the home page, scroll the product grid
2. **Search / Filter** — type in the search bar or tap a category pill
3. **View Detail** — click a product card to see full description, sizes, colors
4. **Add to Cart** — select size + color, click "Add to Cart"
5. **Review Cart** — navigate to `/cart`, adjust quantities or remove items
6. **Checkout** — fill shipping info, then payment details (mock)
7. **Confirmation** — see order number and estimated delivery date

## Mock API

All data is served from `lib/api.ts` which wraps the product catalogue in `lib/products.ts` and adds simulated network latency (200–1200 ms). There is a 5% chance of mock payment failure to exercise error handling.

To swap in a real API, replace the functions in `lib/api.ts` with actual `fetch()` calls.

## License

MIT
