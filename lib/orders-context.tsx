"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Order } from "@/lib/types";

// ─── State ───────────────────────────────────────────────────────────────────

interface OrdersState {
  orders: Order[];
  isHydrated: boolean;
}

// ─── Actions ─────────────────────────────────────────────────────────────────

type OrdersAction =
  | { type: "ADD_ORDER"; payload: Order }
  | { type: "HYDRATE"; payload: Order[] }
  | {
      type: "UPDATE_ORDER_STATUS";
      payload: { orderId: string; status: "pending" | "processing" | "shipped" | "delivered" | "failed"; failureReason?: string };
    };

// ─── Reducer ─────────────────────────────────────────────────────────────────

function ordersReducer(state: OrdersState, action: OrdersAction): OrdersState {
  switch (action.type) {
    case "ADD_ORDER":
      return {
        ...state,
        orders: [action.payload, ...state.orders],
      };

    case "UPDATE_ORDER_STATUS": {
      const { orderId, status, failureReason } = action.payload;
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === orderId
            ? { ...order, status, failureReason }
            : order
        ),
      };
    }

    case "HYDRATE":
      return { ...state, orders: action.payload, isHydrated: true };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface OrdersContextValue {
  orders: Order[];
  addOrder: (order: Order) => void;
  getOrder: (orderId: string) => Order | undefined;
  updateOrderStatus: (
    orderId: string,
    status: "pending" | "processing" | "shipped" | "delivered" | "failed",
    failureReason?: string
  ) => void;
  isHydrated: boolean;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

const STORAGE_KEY = "streetfit-orders";

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(ordersReducer, {
    orders: [],
    isHydrated: false,
  });

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Order[];
        dispatch({ type: "HYDRATE", payload: parsed });
      } else {
        dispatch({ type: "HYDRATE", payload: [] });
      }
    } catch {
      dispatch({ type: "HYDRATE", payload: [] });
    }
  }, []);

  // Persist to localStorage on every change (after hydration)
  useEffect(() => {
    if (state.isHydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orders));
    }
  }, [state.orders, state.isHydrated]);

  const addOrder = useCallback((order: Order) => {
    dispatch({ type: "ADD_ORDER", payload: order });
  }, []);

  const getOrder = useCallback(
    (orderId: string) => {
      return state.orders.find((order) => order.id === orderId);
    },
    [state.orders]
  );

  const updateOrderStatus = useCallback(
    (
      orderId: string,
      status: "pending" | "processing" | "shipped" | "delivered" | "failed",
      failureReason?: string
    ) => {
      dispatch({
        type: "UPDATE_ORDER_STATUS",
        payload: { orderId, status, failureReason },
      });
    },
    []
  );

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders: state.orders,
      addOrder,
      getOrder,
      updateOrderStatus,
      isHydrated: state.isHydrated,
    }),
    [state.orders, state.isHydrated, addOrder, getOrder, updateOrderStatus]
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider");
  return ctx;
}
