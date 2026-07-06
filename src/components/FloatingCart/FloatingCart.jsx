import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { formatCurrency } from '../../utils/currency';

export default function FloatingCart() {
  const { totals, setCartOpen } = useRestaurant();

  return (
    <AnimatePresence>
      {totals.count > 0 && (
        <motion.button
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-1/2 z-40 flex h-16 w-[calc(100%-32px)] max-w-[390px] -translate-x-1/2 items-center justify-between rounded-3xl bg-dragon-black px-5 text-white shadow-2xl"
          type="button"
        >
          <span className="inline-flex items-center gap-3 text-sm font-black">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-dragon-red">
              <ShoppingBag className="h-5 w-5" />
            </span>
            {totals.count} item{totals.count > 1 ? 's' : ''}
          </span>
          <span className="text-right text-sm font-black">
            {formatCurrency(totals.grandTotal)}
            <span className="block text-[10px] font-bold text-white/60">View cart</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
