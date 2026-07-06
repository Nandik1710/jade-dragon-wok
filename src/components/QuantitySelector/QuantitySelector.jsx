import React from 'react';
import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ quantity = 0, onIncrease, onDecrease, compact = false }) {
  if (quantity <= 0) return null;

  return (
    <div
      className={`inline-flex items-center rounded-full bg-white font-extrabold text-dragon-black ring-1 ring-zinc-200 ${
        compact ? 'h-9' : 'h-10'
      }`}
      aria-label={`Quantity ${quantity}`}
    >
      <button
        onClick={onDecrease}
        className={`${compact ? 'h-9 w-9' : 'h-10 w-10'} grid place-items-center rounded-full text-dragon-red`}
        type="button"
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-6 text-center text-sm">{quantity}</span>
      <button
        onClick={onIncrease}
        className={`${compact ? 'h-9 w-9' : 'h-10 w-10'} grid place-items-center rounded-full text-emerald-700`}
        type="button"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
