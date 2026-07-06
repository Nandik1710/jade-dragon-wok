import React from 'react';
import { AnimatePresence } from 'framer-motion';
import CartDrawer from '../components/CartDrawer/CartDrawer';
import CategoryTabs from '../components/CategoryTabs/CategoryTabs';
import Checkout from '../components/Checkout/Checkout';
import SuccessScreen from '../components/Checkout/SuccessScreen';
import FloatingCart from '../components/FloatingCart/FloatingCart';
import FoodCard from '../components/FoodCard/FoodCard';
import Footer from '../components/Footer/Footer';
import Hero from '../components/Hero/Hero';
import Receipt from '../components/Receipt/Receipt';
import SearchBar from '../components/SearchBar/SearchBar';
import { useRestaurant } from '../context/RestaurantContext';

export default function Home() {
  const { filteredItems, activeCategory } = useRestaurant();

  return (
    <main className="min-h-screen bg-zinc-200 text-dragon-black">
      <div className="mx-auto min-h-screen max-w-[430px] overflow-hidden bg-dragon-ivory shadow-2xl">
        <Hero />
        <SearchBar />
        <CategoryTabs />

        <section className="px-4 pb-6 pt-3">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase text-dragon-red">Menu</p>
              <h2 className="text-2xl font-black">{activeCategory}</h2>
            </div>
            <p className="text-xs font-extrabold text-zinc-500">{filteredItems.length} dishes</p>
          </div>

          <AnimatePresence mode="popLayout">
            <div className="space-y-5">
              {filteredItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="rounded-3xl bg-white px-6 py-12 text-center shadow-sm">
              <p className="text-sm font-black">No matching dishes</p>
              <p className="mt-2 text-xs font-semibold text-zinc-500">Try a different search or filter.</p>
            </div>
          )}
        </section>

        <Footer />
      </div>

      <FloatingCart />
      <CartDrawer />
      <Checkout />
      <SuccessScreen />
      <Receipt />
    </main>
  );
}
