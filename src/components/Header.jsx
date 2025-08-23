import React from 'react';

export default function Header({ onAdd }) {
  return (
    <header className="sticky top-0 z-10 shadow-lg bg-white/80 backdrop-blur mb-3">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-700">Product Management</h1>
        <button
          onClick={onAdd}
          className="cursor-pointer bg-sky-700 rounded-2xl px-4 py-2 text-sm font-semibold shadow bg-gray-900 text-white hover:opacity-90"
        >
          + Add Product
        </button>
      </div>
    </header>
  );
}