import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Product, ProductCategory, ProductSize } from '../types/product';
import { WishlistItem, WatchPreferences } from '../types/wishlist';
import { BagItem, BagSummary } from '../types/bag';
import { MOCK_PRODUCTS } from '../data/products';
import { INITIAL_WISHLIST } from '../data/initialWishlist';
import { storage } from '../lib/storage';

export type ScreenType = 'home' | 'listing' | 'detail' | 'wishlist' | 'bag' | 'profile';

export type NavScreen = Exclude<ScreenType, 'detail'>;

interface AppContextType {
  // Navigation
  currentScreen: ScreenType;
  prevScreen: NavScreen;
  selectedProductId: string | null;
  activeCategory: ProductCategory | 'All';
  searchQuery: string;
  navigateTo: (screen: ScreenType, productId?: string | null, category?: ProductCategory | 'All') => void;
  setSearchQuery: (query: string) => void;
  setActiveCategory: (cat: ProductCategory | 'All') => void;

  // Products
  products: Product[];
  getProductById: (id: string) => Product | undefined;

  // Wishlist
  wishlist: WishlistItem[];
  toggleWishlist: (productId: string, preferredSize?: ProductSize) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getWishlistItem: (productId: string) => WishlistItem | undefined;

  // Decision Assist Modal / Sheet
  activeDecisionProductId: string | null;
  activeDecisionSize: ProductSize | null;
  isDecisionSheetOpen: boolean;
  openDecisionAssist: (productId: string, targetSize?: ProductSize) => void;
  closeDecisionAssist: () => void;
  setActiveDecisionSize: (size: ProductSize) => void;

  // Watch Preferences Modal
  activeWatchProductId: string | null;
  isWatchModalOpen: boolean;
  openWatchModal: (productId: string) => void;
  closeWatchModal: () => void;
  saveWatchPreferences: (productId: string, preferences: WatchPreferences) => void;

  // Bag & Checkout
  bag: BagItem[];
  addToBag: (productId: string, size: ProductSize, quantity?: number) => void;
  removeFromBag: (bagItemId: string) => void;
  updateBagQuantity: (bagItemId: string, quantity: number) => void;
  clearBag: () => void;
  bagSummary: BagSummary;
  totalBagCount: number;
  isOrderSuccessOpen: boolean;
  completeMockCheckout: () => void;
  closeOrderSuccess: () => void;

  // Feedback & Reset
  toastMessage: string | null;
  showToast: (msg: string) => void;
  resetToDemoState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [prevScreen, setPrevScreen] = useState<NavScreen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Wishlist State (loaded from storage or initialized with demo items)
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    return storage.get<WishlistItem[]>(storage.keys.WISHLIST, INITIAL_WISHLIST);
  });

  // Bag State
  const [bag, setBag] = useState<BagItem[]>(() => {
    return storage.get<BagItem[]>(storage.keys.BAG, []);
  });

  // Decision Assist Sheet State
  const [activeDecisionProductId, setActiveDecisionProductId] = useState<string | null>(null);
  const [activeDecisionSize, setActiveDecisionSize] = useState<ProductSize | null>(null);
  const [isDecisionSheetOpen, setIsDecisionSheetOpen] = useState<boolean>(false);

  // Watch Modal State
  const [activeWatchProductId, setActiveWatchProductId] = useState<string | null>(null);
  const [isWatchModalOpen, setIsWatchModalOpen] = useState<boolean>(false);

  // Order Success Modal State
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState<boolean>(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist wishlist
  useEffect(() => {
    storage.set(storage.keys.WISHLIST, wishlist);
  }, [wishlist]);

  // Persist bag
  useEffect(() => {
    storage.set(storage.keys.BAG, bag);
  }, [bag]);

  // Toast Auto-Dismiss
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const navigateTo = (screen: ScreenType, productId: string | null = null, category: ProductCategory | 'All' = 'All') => {
    // Track the previous non-detail screen for smart back navigation
    if (screen === 'detail') {
      if (currentScreen !== 'detail') {
        setPrevScreen(currentScreen as NavScreen);
      }
    } else {
      setPrevScreen(currentScreen !== 'detail' ? currentScreen as NavScreen : prevScreen);
    }
    setCurrentScreen(screen);
    if (productId !== undefined) {
      setSelectedProductId(productId);
    }
    if (category !== undefined) {
      setActiveCategory(category);
    }
    // Close overlays when switching primary screens
    setIsDecisionSheetOpen(false);
    setIsWatchModalOpen(false);
  };

  const getProductById = (id: string): Product | undefined => {
    return MOCK_PRODUCTS.find((p) => p.id === id);
  };

  const isInWishlist = (productId: string): boolean => {
    return wishlist.some((item) => item.productId === productId);
  };

  const getWishlistItem = (productId: string): WishlistItem | undefined => {
    return wishlist.find((item) => item.productId === productId);
  };

  const toggleWishlist = (productId: string, preferredSize?: ProductSize) => {
    const product = getProductById(productId);
    if (!product) return;

    if (isInWishlist(productId)) {
      setWishlist((prev) => prev.filter((item) => item.productId !== productId));
      showToast(`Removed from Wishlist`);
      if (activeDecisionProductId === productId) {
        setIsDecisionSheetOpen(false);
      }
    } else {
      const defaultSize: ProductSize =
        preferredSize || product.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || 'M';
      const newItem: WishlistItem = {
        productId,
        addedAt: new Date().toISOString(),
        preferredSize: defaultSize,
      };
      setWishlist((prev) => [newItem, ...prev]);
      showToast(`Added to Wishlist`);
    }
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.productId !== productId));
    showToast(`Removed from Wishlist`);
    if (activeDecisionProductId === productId) {
      setIsDecisionSheetOpen(false);
    }
  };

  const openDecisionAssist = (productId: string, targetSize?: ProductSize) => {
    const product = getProductById(productId);
    if (!product) return;

    const item = getWishlistItem(productId);
    const size = targetSize || item?.preferredSize || product.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || 'M';

    setActiveDecisionProductId(productId);
    setActiveDecisionSize(size);
    setIsDecisionSheetOpen(true);
  };

  const closeDecisionAssist = () => {
    setIsDecisionSheetOpen(false);
    setActiveDecisionProductId(null);
    setActiveDecisionSize(null);
  };

  const openWatchModal = (productId: string) => {
    setActiveWatchProductId(productId);
    setIsWatchModalOpen(true);
    // Keep Decision Assist closed or layered
    setIsDecisionSheetOpen(false);
  };

  const closeWatchModal = () => {
    setIsWatchModalOpen(false);
    setActiveWatchProductId(null);
  };

  const saveWatchPreferences = (productId: string, preferences: WatchPreferences) => {
    setWishlist((prev) =>
      prev.map((item) => {
        if (item.productId === productId) {
          return {
            ...item,
            watchPreferences: {
              ...preferences,
              enabled: true,
              savedAt: new Date().toISOString(),
            },
          };
        }
        return item;
      })
    );
    closeWatchModal();
    showToast(`✨ Watch saved! We'll track price & size updates.`);
  };

  const addToBag = (productId: string, size: ProductSize, quantity: number = 1) => {
    const product = getProductById(productId);
    if (!product) return;

    const sizeOpt = product.sizes.find((s) => s.size === size);
    if (!sizeOpt || sizeOpt.status === 'OUT_OF_STOCK') {
      showToast(`⚠️ Size ${size} is currently out of stock.`);
      return;
    }

    const bagItemId = `${productId}_${size}`;
    setBag((prev) => {
      const existing = prev.find((item) => item.id === bagItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === bagItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [
          ...prev,
          {
            id: bagItemId,
            productId,
            selectedSize: size,
            quantity,
            addedAt: new Date().toISOString(),
          },
        ];
      }
    });

    closeDecisionAssist();
    showToast(`🛍️ Added Size ${size} to Bag!`);
  };

  const removeFromBag = (bagItemId: string) => {
    setBag((prev) => prev.filter((item) => item.id !== bagItemId));
    showToast(`Removed from Bag`);
  };

  const updateBagQuantity = (bagItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBag(bagItemId);
    } else {
      setBag((prev) =>
        prev.map((item) => (item.id === bagItemId ? { ...item, quantity } : item))
      );
    }
  };

  const clearBag = () => {
    setBag([]);
  };

  const totalBagCount = useMemo(() => {
    return bag.reduce((total, item) => total + item.quantity, 0);
  }, [bag]);

  const bagSummary = useMemo((): BagSummary => {
    let totalMrp = 0;
    let subtotal = 0;

    bag.forEach((item) => {
      const prod = getProductById(item.productId);
      if (prod) {
        totalMrp += prod.originalPrice * item.quantity;
        subtotal += prod.currentPrice * item.quantity;
      }
    });

    const totalDiscount = totalMrp - subtotal;
    const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 79;
    const convenienceFee = subtotal === 0 ? 0 : 20;
    const totalAmount = subtotal + deliveryFee + convenienceFee;

    return {
      totalMrp,
      totalDiscount,
      subtotal,
      deliveryFee,
      convenienceFee,
      totalAmount,
      savings: totalDiscount,
    };
  }, [bag]);

  const completeMockCheckout = () => {
    if (bag.length === 0) {
      showToast(`⚠️ Your bag is empty.`);
      return;
    }
    setIsOrderSuccessOpen(true);
    clearBag();
  };

  const closeOrderSuccess = () => {
    setIsOrderSuccessOpen(false);
    navigateTo('home');
  };

  const resetToDemoState = () => {
    setWishlist(INITIAL_WISHLIST);
    setBag([]);
    setCurrentScreen('wishlist');
    setPrevScreen('wishlist');
    setIsDecisionSheetOpen(false);
    setIsWatchModalOpen(false);
    setIsOrderSuccessOpen(false);
    showToast(`🔄 Demo state restored — 5 decision scenarios ready`);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        prevScreen,
        selectedProductId,
        activeCategory,
        searchQuery,
        navigateTo,
        setSearchQuery,
        setActiveCategory,
        products: MOCK_PRODUCTS,
        getProductById,
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        getWishlistItem,
        activeDecisionProductId,
        activeDecisionSize,
        isDecisionSheetOpen,
        openDecisionAssist,
        closeDecisionAssist,
        setActiveDecisionSize,
        activeWatchProductId,
        isWatchModalOpen,
        openWatchModal,
        closeWatchModal,
        saveWatchPreferences,
        bag,
        addToBag,
        removeFromBag,
        updateBagQuantity,
        clearBag,
        bagSummary,
        totalBagCount,
        isOrderSuccessOpen,
        completeMockCheckout,
        closeOrderSuccess,
        toastMessage,
        showToast,
        resetToDemoState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
