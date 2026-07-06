import React from 'react';
import clsx from '../../utils/clsx';

export default function Badge({ children, tone = 'gold', className = '' }) {
  const tones = {
    gold: 'bg-dragon-gold/15 text-[#7A5A00] ring-dragon-gold/30',
    red: 'bg-dragon-red/10 text-dragon-red ring-dragon-red/20',
    black: 'bg-dragon-black text-white ring-black/10',
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ring-1',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
