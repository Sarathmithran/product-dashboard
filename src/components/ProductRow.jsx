import React from 'react';

export default function ProductRow({ product, onEdit, onDelete }) {
  return (
    <tr key={product.id} className="border-t border-gray-300">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={product.image}
            alt={product.title}
            className="h-12 w-12 rounded-lg object-contain"
          />
          <div>
            <div className="font-medium line-clamp-2 max-w-[38ch]">{product.title}</div>
            <div className="text-xs text-gray-500 line-clamp-1 max-w-[60ch]">
              {product.description}
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 capitalize">{product.category}</td>
      <td className="px-4 py-3">${Number(product.price).toFixed(2)}</td>
      <td className="px-4 py-3">
        <div className="flex justify-end gap-2">
          <button
            onClick={() => onEdit(product)}
            className="cursor-pointer bg-sky-600 text-white rounded-xl border px-3 py-1 text-xs font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="cursor-pointer bg-red-600 text-white rounded-xl border px-3 py-1 text-xs font-medium"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}