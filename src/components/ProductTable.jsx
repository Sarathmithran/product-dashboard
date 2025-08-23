import React from 'react';
import ProductRow from "./ProductRow";

export default function ProductTable({ products, loading, error, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-3 text-left">Product</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-left">Price</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                Loading products…
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-red-600">{error}</td>
            </tr>
          ) : products.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                No products found.
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <ProductRow key={p.id} product={p} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}