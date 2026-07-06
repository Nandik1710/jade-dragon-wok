import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ReceiptText } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { formatCurrency } from '../../utils/currency';

export default function Checkout() {
  const { cart, totals, checkoutOpen, setCheckoutOpen, confirmOrder } = useRestaurant();

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-dragon-black/70" />
          <motion.section
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute inset-y-0 right-0 w-full max-w-[430px] overflow-y-auto bg-dragon-ivory"
            aria-label="Checkout"
          >
            <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-black/5 bg-white px-4 py-4">
              <button
                onClick={() => setCheckoutOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-zinc-100"
                type="button"
                aria-label="Back to cart"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div>
                <p className="text-xs font-extrabold uppercase text-dragon-red">Secure frontend checkout</p>
                <h2 className="text-xl font-black text-dragon-black">Order Summary</h2>
              </div>
            </header>

            <div className="px-4 py-5">
              <div className="rounded-3xl bg-dragon-black p-5 text-white shadow-premium">
                <ReceiptText className="h-7 w-7 text-dragon-gold" />
                <p className="mt-3 text-sm font-bold text-white/70">Pickup / Table Order</p>
                <p className="text-2xl font-black">Jade Dragon Wok</p>
              </div>

              <div className="mt-4 space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 rounded-2xl bg-white p-4 text-sm shadow-sm">
                    <div>
                      <p className="font-black text-dragon-black">{item.name}</p>
                      <p className="text-xs font-bold text-zinc-500">Qty {item.quantity}</p>
                    </div>
                    <p className="font-black text-dragon-black">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
                <div className="space-y-3 text-sm font-bold text-zinc-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST</span>
                    <span>{formatCurrency(totals.gst)}</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-zinc-200 pt-3 text-xl font-black text-dragon-black">
                    <span>Total</span>
                    <span>{formatCurrency(totals.grandTotal)}</span>
                  </div>
                </div>
                <button
                  onClick={confirmOrder}
                  className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-dragon-red text-sm font-black text-white shadow-lg shadow-red-900/20 active:scale-[0.98]"
                  type="button"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Confirm Order
                </button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
