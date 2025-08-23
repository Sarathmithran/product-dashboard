import { useEffect, useMemo, useState } from "react";
import { axiosInstance } from "./services/api";
import ProductTable from "./components/ProductTable";
import Controls from "./components/Controls";
import Header from "./components/Header";
import ProductModal from "./components/ProductModal";
import { emptyForm } from "./util/emptyForm";

export default function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [isOpen, setIsOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm());
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [pRes, cRes] = await Promise.all([
          axiosInstance.get("/products"),
          axiosInstance.get("/products/categories"),
        ]);
        setProducts(pRes.data);
        setCategories(cRes.data);
      } catch (err) {
        setError(err.message || "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "all" ? true : p.category === category;
      return matchSearch && matchCat;
    });
  }, [products, search, category]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm());
    setIsOpen(true);
  };

  const openEditModal = (p) => {
    setEditingId(p.id);
    setForm({ ...p, price: String(p.price) });
    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      setProducts((cur) => cur.filter((p) => p.id !== id));
      await axiosInstance.delete(`/products/${id}`);
    } catch {
      setError("Delete failed, refreshing…");
      const res = await axiosInstance.get("/products");
      setProducts(res.data);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price) || 0 };
      if (editingId == null) {
        const res = await axiosInstance.post("/products", payload);
        const id = res.data.id ?? Math.max(0, ...products.map((p) => p.id)) + 1;
        setProducts((cur) => [{ id, ...payload }, ...cur]);
      } else {
        await axiosInstance.put(`/products/${editingId}`, payload);
        setProducts((cur) => cur.map((p) => (p.id === editingId ? { ...p, ...payload } : p)));
      }
      setIsOpen(false);
    } catch (err) {
      setError(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header onAdd={openAddModal} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Controls
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
        />
        <ProductTable
          products={filtered}
          loading={loading}
          error={error}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      </main>
      <ProductModal
        isOpen={isOpen}
        saving={saving}
        form={form}
        categories={categories}
        editingId={editingId}
        onChange={onChange}
        onClose={() => setIsOpen(false)}
        onSubmit={onSubmit}
      />
    </div>
  );
}