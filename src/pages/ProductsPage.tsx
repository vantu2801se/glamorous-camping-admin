import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Pagination } from "../components/ui/Pagination";
import { EmptyState } from "../components/ui/EmptyState";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { ProductFormModal } from "../components/products/ProductFormModal";
import { formatCurrency } from "../lib/format";
import type { Product } from "../types";

const PAGE_SIZE = 8;

export function ProductsPage() {
  const { products, categories, removeProduct } = useData();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [stockFilter, setStockFilter] = useState<"" | "low" | "out">("");
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
      if (categoryFilter && p.categorySlug !== categoryFilter) return false;
      if (stockFilter === "low" && !(p.stock > 0 && p.stock <= 8)) return false;
      if (stockFilter === "out" && p.stock !== 0) return false;
      return true;
    });
  }, [products, search, categoryFilter, stockFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openCreate = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setFormOpen(true);
  };

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("");
    setStockFilter("");
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">{filtered.length} sản phẩm</p>
        <Button icon={<Plus size={16} />} onClick={openCreate}>
          Thêm sản phẩm
        </Button>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Tìm theo tên hoặc thương hiệu..."
              className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600"
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={stockFilter}
            onChange={(e) => {
              setStockFilter(e.target.value as "" | "low" | "out");
              setPage(1);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600"
          >
            <option value="">Tất cả tồn kho</option>
            <option value="low">Sắp hết hàng</option>
            <option value="out">Hết hàng</option>
          </select>
        </div>

        {paged.length === 0 ? (
          <EmptyState title="Không tìm thấy sản phẩm nào" description="Thử điều chỉnh bộ lọc hoặc từ khoá tìm kiếm." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="px-4 py-3 font-medium">Sản phẩm</th>
                  <th className="px-4 py-3 font-medium">Danh mục</th>
                  <th className="px-4 py-3 font-medium">Giá</th>
                  <th className="px-4 py-3 font-medium">Tồn kho</th>
                  <th className="px-4 py-3 font-medium">Nhãn</th>
                  <th className="px-4 py-3 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paged.map((p) => (
                  <tr key={p.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="h-11 w-11 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="max-w-xs truncate font-medium text-gray-700">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{categoryName(p.categorySlug)}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-700">{formatCurrency(p.price)}</p>
                      {p.compareAtPrice && (
                        <p className="text-xs text-gray-400 line-through">
                          {formatCurrency(p.compareAtPrice)}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {p.stock === 0 ? (
                        <Badge tone="red">Hết hàng</Badge>
                      ) : p.stock <= 8 ? (
                        <Badge tone="gold">{p.stock} còn lại</Badge>
                      ) : (
                        <span className="text-gray-600">{p.stock}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {p.flags.includes("new") && <Badge tone="blue">Mới</Badge>}
                        {p.flags.includes("featured") && <Badge tone="green">Nổi bật</Badge>}
                        {p.flags.includes("flash") && <Badge tone="gold">Flash</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openEdit(p)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-brand-green-700 cursor-pointer"
                          aria-label="Sửa"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setDeletingProduct(p)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          aria-label="Xoá"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      {filtered.length === 0 && products.length > 0 && (
        <button onClick={resetFilters} className="text-xs text-brand-green-700 hover:underline">
          Xoá tất cả bộ lọc
        </button>
      )}

      <ProductFormModal open={formOpen} onClose={() => setFormOpen(false)} product={editingProduct} />

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title="Xoá sản phẩm"
        message={`Bạn có chắc muốn xoá "${deletingProduct?.name}"? Hành động này không thể hoàn tác.`}
        onCancel={() => setDeletingProduct(null)}
        onConfirm={() => {
          if (deletingProduct) removeProduct(deletingProduct.id);
          setDeletingProduct(null);
        }}
      />
    </div>
  );
}
