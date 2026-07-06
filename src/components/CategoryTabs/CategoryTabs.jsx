import React from 'react';
import { motion } from 'framer-motion';
import { useRestaurant } from '../../context/RestaurantContext';

export default function CategoryTabs() {
  const { categories, activeCategory, setActiveCategory } = useRestaurant();

  return (
    <nav className="sticky top-0 z-30 bg-dragon-ivory/95 px-4 py-3 backdrop-blur" aria-label="Menu categories">
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {categories.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${
                active ? 'text-white' : 'bg-white text-zinc-600 shadow-sm'
              }`}
              type="button"
            >
              {active && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-dragon-red shadow-lg shadow-red-900/20"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
