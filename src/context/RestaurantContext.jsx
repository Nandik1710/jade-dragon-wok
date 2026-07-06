import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { categories, menuItems, restaurant } from '../data/menu';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getCartTotals } from '../utils/cartTotals';
import { createReceiptNumber } from '../utils/receipt';

const RestaurantContext = createContext(null);

export function RestaurantProvider({ children }) {
  const [cart, setCart] = useLocalStorage('jade-dragon-cart', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [dietFilter, setDietFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const addItem = useCallback((item) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
  }, [setCart]);

  const decreaseItem = useCallback((id) => {
    setCart((current) =>
      current
        .map((entry) => (entry.id === id ? { ...entry, quantity: entry.quantity - 1 } : entry))
        .filter((entry) => entry.quantity > 0)
    );
  }, [setCart]);

  const removeItem = useCallback((id) => {
    setCart((current) => current.filter((entry) => entry.id !== id));
  }, [setCart]);

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const totals = useMemo(() => getCartTotals(cart, restaurant.gstRate), [cart]);

  const filteredItems = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    const result = menuItems.filter((item) => {
      const matchesCategory = item.category === activeCategory;
      const matchesDiet =
        dietFilter === 'all' || (dietFilter === 'veg' ? item.veg : !item.veg);
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search);
      return matchesCategory && matchesDiet && matchesSearch;
    });

    if (sortOrder === 'low') return [...result].sort((a, b) => a.price - b.price);
    if (sortOrder === 'high') return [...result].sort((a, b) => b.price - a.price);
    return [...result].sort((a, b) => Number(b.popular) - Number(a.popular));
  }, [activeCategory, dietFilter, searchTerm, sortOrder]);

  const confirmOrder = useCallback(() => {
    const order = {
      receiptNumber: createReceiptNumber(),
      items: cart,
      totals,
      createdAt: new Date().toISOString()
    };
    setSuccessOrder(order);
    setReceiptOpen(false);
    setCheckoutOpen(false);
    setCartOpen(false);
    clearCart();
  }, [cart, clearCart, totals]);

  const value = useMemo(
    () => ({
      restaurant,
      categories,
      menuItems,
      filteredItems,
      cart,
      totals,
      searchTerm,
      setSearchTerm,
      activeCategory,
      setActiveCategory,
      dietFilter,
      setDietFilter,
      sortOrder,
      setSortOrder,
      cartOpen,
      setCartOpen,
      checkoutOpen,
      setCheckoutOpen,
      successOrder,
      setSuccessOrder,
      receiptOpen,
      setReceiptOpen,
      addItem,
      decreaseItem,
      removeItem,
      clearCart,
      confirmOrder
    }),
    [
      activeCategory,
      addItem,
      cart,
      cartOpen,
      checkoutOpen,
      clearCart,
      confirmOrder,
      decreaseItem,
      dietFilter,
      filteredItems,
      removeItem,
      searchTerm,
      sortOrder,
      successOrder,
      receiptOpen,
      totals
    ]
  );

  return <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>;
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used inside RestaurantProvider');
  }
  return context;
}
