import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Flame, Leaf, Plus, Star } from 'lucide-react';
import Badge from '../Badge/Badge';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { useRestaurant } from '../../context/RestaurantContext';
import { formatCurrency } from '../../utils/currency';

function FoodCard({ item }) {
  const { cart, addItem, decreaseItem } = useRestaurant();
  const cartEntry = cart.find((entry) => entry.id === item.id);
  const quantity = cartEntry?.quantity ?? 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      whileHover={{ y: -2 }}
      className="overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/[0.04]"
    >
      <div className="relative h-48">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone={item.veg ? 'green' : 'red'}>
            <Leaf className="mr-1 h-3 w-3" />
            {item.veg ? 'Veg' : 'Non Veg'}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-extrabold text-dragon-black">
          <Star className="h-3.5 w-3.5 fill-dragon-gold text-dragon-gold" />
          {item.rating}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-black leading-tight text-dragon-black">{item.name}</h3>
            <p className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-zinc-500">
              {item.description}
            </p>
          </div>
          <p className="shrink-0 text-base font-black text-dragon-red">{formatCurrency(item.price)}</p>
        </div>

        <div className="mt-3 flex min-h-7 flex-wrap gap-2">
          {item.recommended && <Badge tone="gold">Chef Recommended</Badge>}
          {item.spicy && (
            <Badge tone="red">
              <Flame className="mr-1 h-3 w-3" />
              Spicy
            </Badge>
          )}
          {item.popular && <Badge tone="black">Popular</Badge>}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <QuantitySelector
            quantity={quantity}
            onDecrease={() => decreaseItem(item.id)}
            onIncrease={() => addItem(item)}
          />
          <button
            onClick={() => addItem(item)}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-dragon-red px-4 text-sm font-black text-white shadow-lg shadow-red-900/20 transition active:scale-[0.98]"
            type="button"
          >
            <Plus className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(FoodCard);
