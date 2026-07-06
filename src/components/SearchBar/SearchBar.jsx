import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export default function SearchBar() {
  const { searchTerm, setSearchTerm, dietFilter, setDietFilter, sortOrder, setSortOrder } =
    useRestaurant();

  return (
    <section className="bg-dragon-ivory px-4 py-4">
      <label className="relative block" htmlFor="dish-search">
        <span className="sr-only">Search dishes</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
        <input
          id="dish-search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="h-14 w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 text-sm font-bold text-dragon-black shadow-sm outline-none transition focus:border-dragon-red focus:ring-4 focus:ring-dragon-red/10"
          placeholder="Search noodles, dumplings, soup..."
          type="search"
        />
      </label>

      <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
        <div className="flex rounded-2xl bg-white p-1 shadow-sm" aria-label="Diet filter">
          {[
            ['all', 'All'],
            ['veg', 'Veg'],
            ['nonveg', 'Non Veg']
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setDietFilter(value)}
              className={`min-h-10 flex-1 rounded-xl px-2 text-xs font-extrabold transition ${
                dietFilter === value
                  ? 'bg-dragon-black text-white shadow-sm'
                  : 'text-zinc-600 hover:text-dragon-black'
              }`}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        <label className="relative">
          <span className="sr-only">Sort menu</span>
          <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dragon-red" />
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className="h-12 rounded-2xl border-0 bg-white pl-9 pr-8 text-xs font-extrabold text-dragon-black shadow-sm outline-none"
          >
            <option value="featured">Featured</option>
            <option value="low">Price Low</option>
            <option value="high">Price High</option>
          </select>
        </label>
      </div>
    </section>
  );
}
