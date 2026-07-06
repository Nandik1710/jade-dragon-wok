import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dragon-black px-5 pb-28 pt-8 text-white">
      <p className="text-xl font-black">Jade Dragon Wok</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-white/62">
        Fresh Chinese flavours, built for quick ordering and smooth future integrations.
      </p>
      <div className="mt-5 flex gap-2 text-[11px] font-extrabold uppercase text-dragon-gold">
        <span>Wok Fresh</span>
        <span aria-hidden="true">/</span>
        <span>Local Storage</span>
        <span aria-hidden="true">/</span>
        <span>Frontend Only</span>
      </div>
    </footer>
  );
}
