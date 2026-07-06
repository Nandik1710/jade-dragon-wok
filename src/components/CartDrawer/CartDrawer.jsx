import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { useRestaurant } from '../../context/RestaurantContext';
import { formatCurrency } from '../../utils/currency';

export default function CartDrawer() {
  const {
    cart,
    totals,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    addItem,
    decreaseItem,
    removeItem,
    clearCart
  } = useRestaurant();

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            type="button"
          />
          <motion.aside
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 360 }}
            className="absolute inset-x-0 bottom-0 mx-auto max-h-[88vh] max-w-[430px] overflow-hidden rounded-t-[34px] bg-dragon-ivory shadow-2xl"
            aria-label="Shopping cart"
          >
            <header className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-4">
              <div>
                <p className="text-xs font-extrabold uppercase text-dragon-red">Your order</p>
                <h2 className="text-xl font-black text-dragon-black">Cart</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-zinc-100 text-dragon-black"
                type="button"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="max-h-[48vh] overflow-y-auto px-4 py-4">
              {cart.length === 0 ? (
                <div className="grid place-items-center rounded-3xl bg-white px-6 py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-dragon-red" />
                  <p className="mt-3 text-sm font-black text-dragon-black">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <article key={item.id} className="grid grid-cols-[72px_1fr] gap-3 rounded-3xl bg-white p-3 shadow-sm">
                      <img src={item.image} alt={item.name} className="h-20 w-[72px] rounded-2xl object-cover" />
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-black leading-tight text-dragon-black">{item.name}</h3>
                            <p className="mt-1 text-xs font-bold text-zinc-500">{formatCurrency(item.price)}</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-dragon-red"
                            type="button"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <QuantitySelector
                            compact
                            quantity={item.quantity}
                            onDecrease={() => decreaseItem(item.id)}
                            onIncrease={() => addItem(item)}
                          />
                          <span className="text-sm font-black text-dragon-black">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <footer className="space-y-3 border-t border-black/5 bg-white px-5 py-4">
              <div className="space-y-2 text-sm font-bold text-zinc-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST 5%</span>
                  <span>{formatCurrency(totals.gst)}</span>
                </div>
                <div className="flex justify-between text-lg font-black text-dragon-black">
                  <span>Grand Total</span>
                  <span>{formatCurrency(totals.grandTotal)}</span>
                </div>
              </div>
              <div className="grid grid-cols-[0.7fr_1.3fr] gap-3">
                <button
                  onClick={clearCart}
                  disabled={!cart.length}
                  className="h-[52px] rounded-2xl bg-zinc-100 text-sm font-black text-dragon-black disabled:opacity-40"
                  type="button"
                >
                  Clear
                </button>
                <button
                  onClick={() => setCheckoutOpen(true)}
                  disabled={!cart.length}
                  className="h-[52px] rounded-2xl bg-dragon-red text-sm font-black text-white shadow-lg shadow-red-900/20 disabled:opacity-40"
                  type="button"
                >
                  Checkout
                </button>
              </div>
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
