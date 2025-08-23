import React from 'react';

export default function Controls({ search, setSearch, category, setCategory, categories }) {
  return (
    <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="col-span-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title…"
          className="w-full rounded-xl bg-white px-3 py-2 focus:outline-none focus:ring"
        />
      </div>
      <div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="cursor-pointer w-full rounded-xl bg-white px-3 py-2 focus:outline-none focus:ring"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}