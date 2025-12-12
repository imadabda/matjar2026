import React, { createContext, useContext, useMemo, useReducer } from 'react';
import type { Product } from '../types';

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartState = {
  itemsById: Record<string, CartItem>;
};

type CartAction =
  | { type: 'ADD'; product: Product; quantity?: number }
  | { type: 'REMOVE'; productId: string }
  | { type: 'SET_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR' };

const CartContext = createContext<{
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  total: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const prev = state.itemsById[action.product.id];
      const quantityToAdd = action.quantity ?? 1;
      const nextQty = Math.max(1, (prev?.quantity ?? 0) + quantityToAdd);

      return {
        itemsById: {
          ...state.itemsById,
          [action.product.id]: {
            product: action.product,
            quantity: nextQty
          }
        }
      };
    }
    case 'REMOVE': {
      const next = { ...state.itemsById };
      delete next[action.productId];
      return { itemsById: next };
    }
    case 'SET_QTY': {
      const item = state.itemsById[action.productId];
      if (!item) return state;
      const qty = Math.max(1, Math.floor(action.quantity));
      return {
        itemsById: {
          ...state.itemsById,
          [action.productId]: {
            ...item,
            quantity: qty
          }
        }
      };
    }
    case 'CLEAR': {
      return { itemsById: {} };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { itemsById: {} });

  const items = useMemo(() => Object.values(state.itemsById), [state.itemsById]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  );

  const total = subtotal;

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      total,
      addToCart: (product: Product, quantity?: number) => dispatch({ type: 'ADD', product, quantity }),
      removeFromCart: (productId: string) => dispatch({ type: 'REMOVE', productId }),
      setQuantity: (productId: string, quantity: number) => dispatch({ type: 'SET_QTY', productId, quantity }),
      clearCart: () => dispatch({ type: 'CLEAR' })
    }),
    [items, subtotal, total, totalItems],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within <CartProvider>');
  }
  return ctx;
}
