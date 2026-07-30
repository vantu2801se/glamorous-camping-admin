import { useState } from "react";
import { Pencil, Plus, Tag, Trash2 } from "lucide-react";
import clsx from "clsx";
import { useData } from "../context/DataContext";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { CategoryFormModal } from "../components/categories/CategoryFormModal";
import type { Category } from "../types";

export function CategoriesPage() {
  const { categories, products, brands, removeCategory, addBrand, removeBrand } = useData();
  const [tab, setTab] = useState<"categories" | "brands">("categories");

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [newBrand, setNewBrand] = useState("");
  const [deletingBrand, setDeletingBrand] = useState<string | null>(null);

  const productCountByCategory = (slug: string) =>
    products.filter((p) => p.categorySlug === slug).length;
  const productCountByBrand = (name: string) => products.filter((p) => p.brand === name).length;

  const handleAddBrand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newBrand.trim();
    if (trimmed) addBrand(trimmed);
    setNewBrand("");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 rounded-xl bg-white p-1 shadow-sm w-fit border border-gray-100">
        <button
          onClick={() => setTab("categories")}
          className={clsx(
            "rounded-lg px-4 py-1.5 text-sm font-medium cursor-pointer",
            tab === "categories" ? "bg-brand-green-700 text-white" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          Danh mục ({categories.length})
        </button>
        <button
          onClick={() => setTab("brands")}
          className={clsx(
            "rounded-lg px-4 py-1.5 text-sm font-medium cursor-pointer",
            tab === "brands" ? "bg-brand-green-700 text-white" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          Thương hiệu ({brands.length})
        </button>
      </div>

      {tab === "categories" ? (
        <>
          <div className="flex justify-end">
            <Button
              icon={<Plus size={16} />}
              onClick={() => {
                setEditingCategory(null);
                setFormOpen(true);
              }}
            >
              Thêm danh mục
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((c) => (
              <div key={c.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <img src={c.image} alt={c.name} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-brand-green-950">{c.name}</h3>
                    <Badge tone="gray">{productCountByCategory(c.slug)} sản phẩm</Badge>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-gray-500">{c.description}</p>
                  <div className="mt-3 flex justify-end gap-1.5">
                    <button
                      onClick={() => {
                        setEditingCategory(c);
                        setFormOpen(true);
                      }}
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-brand-green-700 cursor-pointer"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => setDeletingCategory(c)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <form onSubmit={handleAddBrand} className="flex gap-2">
            <input
              value={newBrand}
              onChange={(e) => setNewBrand(e.target.value)}
              placeholder="Tên thương hiệu mới"
              className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
            <Button type="submit" icon={<Plus size={16} />}>
              Thêm
            </Button>
          </form>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b) => (
              <div
                key={b}
                className="flex items-center justify-between rounded-xl border border-gray-100 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <Tag size={15} className="text-brand-green-700" />
                  <span className="text-sm font-medium text-gray-700">{b}</span>
                  <span className="text-xs text-gray-400">({productCountByBrand(b)})</span>
                </div>
                <button
                  onClick={() => setDeletingBrand(b)}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <CategoryFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        category={editingCategory}
      />

      <ConfirmDialog
        open={Boolean(deletingCategory)}
        title="Xoá danh mục"
        message={`Bạn có chắc muốn xoá danh mục "${deletingCategory?.name}"? Các sản phẩm thuộc danh mục này sẽ không bị xoá nhưng cần được gán lại danh mục khác.`}
        onCancel={() => setDeletingCategory(null)}
        onConfirm={() => {
          if (deletingCategory) removeCategory(deletingCategory.id);
          setDeletingCategory(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(deletingBrand)}
        title="Xoá thương hiệu"
        message={`Bạn có chắc muốn xoá thương hiệu "${deletingBrand}"?`}
        onCancel={() => setDeletingBrand(null)}
        onConfirm={() => {
          if (deletingBrand) removeBrand(deletingBrand);
          setDeletingBrand(null);
        }}
      />
    </div>
  );
}
