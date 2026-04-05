import { create } from 'zustand';
import { Product } from '../data/products';

interface CartItem extends Product {
  cartId: string;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, size: number, color: string) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  cartTotal: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  addToCart: (product, size, color) => set((state) => {
    const existingItem = state.cart.find(
      item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
    );

    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.cartId === existingItem.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    }

    return {
      cart: [...state.cart, {
        ...product,
        cartId: `${product.id}-${size}-${color}`,
        selectedSize: size,
        selectedColor: color,
        quantity: 1
      }]
    };
  }),
  removeFromCart: (cartId) => set((state) => ({
    cart: state.cart.filter(item => item.cartId !== cartId)
  })),
  updateQuantity: (cartId, quantity) => set((state) => ({
    cart: state.cart.map(item =>
      item.cartId === cartId ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),
  toggleWishlist: (productId) => set((state) => ({
    wishlist: state.wishlist.includes(productId)
      ? state.wishlist.filter(id => id !== productId)
      : [...state.wishlist, productId]
  })),
  clearCart: () => set({ cart: [] }),
  cartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}));
