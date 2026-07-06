import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, Star } from 'lucide-react';
import Badge from '../Badge/Badge';
import { useRestaurant } from '../../context/RestaurantContext';

function Lantern({ side }) {
  return (
    <div
      className={`absolute top-3 ${side === 'left' ? 'left-5' : 'right-6'} animate-lantern`}
      aria-hidden="true"
    >
      <div className="h-8 w-6 rounded-full bg-dragon-red shadow-lg shadow-red-950/20 ring-2 ring-dragon-gold/50" />
      <div className="mx-auto h-3 w-0.5 bg-dragon-gold" />
    </div>
  );
}

export default function Hero() {
  const { restaurant } = useRestaurant();

  return (
    <section className="relative overflow-hidden bg-dragon-black text-white">
      <div className="absolute inset-0 opacity-[0.13] dragon-pattern" aria-hidden="true" />
      <Lantern side="left" />
      <Lantern side="right" />

      <motion.div
        className="relative px-5 pb-5 pt-12"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-between gap-3">
          <Badge tone="green">Open Now</Badge>
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-dragon-gold text-dragon-gold" />
            {restaurant.rating}
          </div>
        </div>

        <h1 className="mt-5 max-w-[12ch] text-[40px] font-black leading-[0.95] tracking-normal">
          {restaurant.name}
        </h1>
        <p className="mt-3 max-w-[260px] text-sm font-semibold leading-5 text-white/78">
          {restaurant.tagline}
        </p>

        <div className="mt-5 flex items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-dragon-black">
            <Clock className="h-3.5 w-3.5 text-dragon-red" />
            {restaurant.deliveryTime}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dragon-gold/40 px-3 py-2 text-dragon-gold">
            <Flame className="h-3.5 w-3.5" />
            Fresh Wok
          </span>
        </div>

        <div className="relative mt-6 h-[210px] overflow-hidden rounded-[32px] shadow-premium">
          <img
            src={restaurant.heroImage}
            alt="Steaming Chinese dishes from Jade Dragon Wok"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="absolute bottom-10 h-12 w-4 rounded-full bg-white/30 blur-md animate-steam"
              style={{ left: `${36 + index * 14}%`, animationDelay: `${index * 0.7}s` }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
