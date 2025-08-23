import React from 'react';

export default function ProductModal({
  isOpen,
  saving,
  form,
  categories,
  editingId,
  onChange,
  onClose,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={() => !saving && onClose()} />
      <div className="relative z-10 w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {editingId == null ? "Add Product" : "Edit Product"}
          </h2>
          <button
            onClick={() => !saving && onClose()}
            className="cursor-pointer rounded-xl px-2 py-1 text-sm hover:bg-gray-100"
            disabled={saving}
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Title</span>
            <input
              name="title"
              required
              value={form.title}
              onChange={onChange}
              className="rounded-xl border px-3 py-2 focus:outline-none focus:ring"
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Price</span>
              <input
                name="price"
                type="number"
                step="0.01"
                required
                value={form.price}
                onChange={onChange}
                className="rounded-xl border px-3 py-2 focus:outline-none focus:ring"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Category</span>
              <select
                name="category"
                required
                value={form.category}
                onChange={onChange}
                className="rounded-xl border px-3 py-2 capitalize focus:outline-none focus:ring"
              >
                <option value="" disabled>Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Image URL</span>
            <input
              name="image"
              type="url"
              required
              value={form.image}
              onChange={onChange}
              className="rounded-xl border px-3 py-2 focus:outline-none focus:ring"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Description</span>
            <textarea
              name="description"
              rows={3}
              required
              value={form.description}
              onChange={onChange}
              className="rounded-xl border px-3 py-2 focus:outline-none focus:ring"
            />
          </label>

          <div className="mt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => !saving && onClose()}
              className="bg-red-600 text-white cursor-pointer rounded-xl border px-4 py-2 text-sm"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer bg-sky-700 rounded-2xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Saving…" : editingId == null ? "Create" : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}