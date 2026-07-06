import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ReceiptText, RotateCcw } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function SuccessScreen() {
  const { successOrder, restaurant, setSuccessOrder, setReceiptOpen } = useRestaurant();

  return (
    <AnimatePresence>
      {successOrder && (
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className="fixed inset-0 z-[65] grid place-items-center bg-dragon-black/70 px-4 backdrop-blur-sm"
          aria-label="Order successful"
        >
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="w-full max-w-[390px] rounded-[34px] bg-white p-6 text-center shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1, stiffness: 240, damping: 16 }}
              className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600"
            >
              <CheckCircle2 className="h-11 w-11" />
            </motion.div>
            <h2 className="mt-5 text-2xl font-black text-dragon-black">Order Confirmed</h2>
            <p className="mx-auto mt-2 max-w-[270px] text-sm font-bold leading-6 text-zinc-500">
              Thank you. The wok is heating up and your food will be ready in {restaurant.prepTime}.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setSuccessOrder(null)}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-zinc-100 text-xs font-black text-dragon-black"
                type="button"
              >
                <RotateCcw className="h-4 w-4" />
                Menu
              </button>
              <button
                onClick={() => setReceiptOpen(true)}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-dragon-red text-xs font-black text-white"
                type="button"
              >
                <ReceiptText className="h-4 w-4" />
                Receipt
              </button>
            </div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
