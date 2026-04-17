import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { defaultOrders, defaultProfile, featuredWishlistIds, products, type Order, type Product, type Profile } from '../data/shop';

type CartItem = {
  productId: string;
  quantity: number;
  selectedOption?: string;
};

type ShopContextValue = {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  profile: Profile;
  addToCart: (productId: string, selectedOption?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  getProduct: (productId: string) => Product | undefined;
};

const STORAGE_KEY = 'krushnam-shop-state';

const ShopContext = createContext<ShopContextValue | null>(null);

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'crimson-heirloom', quantity: 1, selectedOption: 'Standard 5.5m' },
    { productId: 'champagne-gold-leaf', quantity: 1, selectedOption: 'Standard 5.5m' },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(featuredWishlistIds);
  const [profile, setProfile] = useState<Profile>(defaultProfile);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as {
        cart?: CartItem[];
        wishlist?: string[];
        profile?: Profile;
      };

      if (parsed.cart) {
        setCart(parsed.cart);
      }
      if (parsed.wishlist) {
        setWishlist(parsed.wishlist);
      }
      if (parsed.profile) {
        setProfile(parsed.profile);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart,
        wishlist,
        profile,
      }),
    );
  }, [cart, wishlist, profile]);

  const value = useMemo<ShopContextValue>(() => {
    const getProduct = (productId: string) => products.find((product) => product.id === productId);

    return {
      products,
      cart,
      wishlist,
      orders: defaultOrders,
      profile,
      addToCart: (productId, selectedOption) => {
        setCart((current) => {
          const existing = current.find((item) => item.productId === productId && item.selectedOption === selectedOption);
          if (existing) {
            return current.map((item) =>
              item.productId === productId && item.selectedOption === selectedOption
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            );
          }

          return [...current, { productId, quantity: 1, selectedOption }];
        });
      },
      removeFromCart: (productId) => {
        setCart((current) => current.filter((item) => item.productId !== productId));
      },
      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          setCart((current) => current.filter((item) => item.productId !== productId));
          return;
        }

        setCart((current) =>
          current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
        );
      },
      toggleWishlist: (productId) => {
        setWishlist((current) =>
          current.includes(productId)
            ? current.filter((id) => id !== productId)
            : [...current, productId],
        );
      },
      updateProfile: (updates) => {
        setProfile((current) => ({ ...current, ...updates }));
      },
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      wishlistCount: wishlist.length,
      cartSubtotal: cart.reduce((sum, item) => {
        const product = getProduct(item.productId);
        return sum + (product?.price ?? 0) * item.quantity;
      }, 0),
      getProduct,
    };
  }, [cart, profile, wishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within ShopProvider');
  }

  return context;
};
