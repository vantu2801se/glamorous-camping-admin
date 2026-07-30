import { useEffect, useState } from "react";
import type { Product, ProductFlag } from "../../types";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useData } from "../../context/DataContext";
import { slugify } from "../../lib/format";

type ProductFormModalProps = {
  open: boolean;
  onClose: () => void;
  product?: Product | null;
};

const EMPTY_FORM = {
  name: "",
  categorySlug: "",
  brand: "",
  price: "",
  compareAtPrice: "",
  image: "",
  shortDescription: "",
  description: "",
  stock: "",
  rating: "4.5",
  reviewCount: "0",
  flags: [] as ProductFlag[],
};

const FLAG_OPTIONS: { value: ProductFlag; label: string }[] = [
  { value: "new", label: "Mới" },
  { value: "featured", label: "Nổi bật" },
  { value: "flash", label: "Flash sale" },
];

export function ProductFormModal({ open, onClose, product }: ProductFormModalProps) {
  const { categories, brands, addProduct, updateProduct } = useData();
  const [form, setForm] = useState(EMPTY_FORM);
  const isEdit = Boolean(product);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        categorySlug: product.categorySlug,
        brand: product.brand,
        price: String(product.price),
        compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : "",
        image: product.image,
        shortDescription: product.shortDescription,
        description: product.description,
        stock: String(product.stock),
        rating: String(product.rating),
        reviewCount: String(product.reviewCount),
        flags: product.flags,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [product, open]);

  const toggleFlag = (flag: ProductFlag) => {
    setForm((f) => ({
      ...f,
      flags: f.flags.includes(flag) ? f.flags.filter((x) => x !== flag) : [...f.flags, flag],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = product?.slug ?? slugify(form.name);
    const image = form.image.trim() || `https://picsum.photos/seed/${slug}/480/360`;

    const payload: Product = {
      id: product?.id ?? slug,
      slug,
      name: form.name.trim(),
      categorySlug: form.categorySlug,
      brand: form.brand.trim(),
      price: Number(form.price) || 0,
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      image,
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim() || form.shortDescription.trim(),
      specs: product?.specs ?? [],
      rating: Number(form.rating) || 0,
      reviewCount: Number(form.reviewCount) || 0,
      stock: Number(form.stock) || 0,
      flags: form.flags,
      createdAt: product?.createdAt ?? new Date().toISOString().slice(0, 10),
    };

    if (isEdit && product) {
      updateProduct(product.id, payload);
    } else {
      addProduct(payload);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tên sản phẩm</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            placeholder="Lều cắm trại Naturehike 2 người"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Danh mục</label>
            <select
              required
              value={form.categorySlug}
              onChange={(e) => setForm((f) => ({ ...f, categorySlug: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            >
              <option value="" disabled>
                Chọn danh mục
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Thương hiệu</label>
            <input
              required
              list="brand-options"
              value={form.brand}
              onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
              placeholder="Naturehike"
            />
            <datalist id="brand-options">
              {brands.map((b) => (
                <option key={b} value={b} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Giá bán (đ)</label>
            <input
              required
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Giá gốc (đ)</label>
            <input
              type="number"
              min={0}
              value={form.compareAtPrice}
              onChange={(e) => setForm((f) => ({ ...f, compareAtPrice: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
              placeholder="Không bắt buộc"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Tồn kho</label>
            <input
              required
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Ảnh sản phẩm (URL)</label>
          <input
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            placeholder="Để trống sẽ dùng ảnh minh hoạ ngẫu nhiên"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Mô tả ngắn</label>
          <input
            required
            value={form.shortDescription}
            onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Mô tả chi tiết</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Đánh giá (0-5)</label>
            <input
              type="number"
              step="0.1"
              min={0}
              max={5}
              value={form.rating}
              onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Số lượt đánh giá</label>
            <input
              type="number"
              min={0}
              value={form.reviewCount}
              onChange={(e) => setForm((f) => ({ ...f, reviewCount: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Gắn nhãn</label>
          <div className="flex flex-wrap gap-4">
            {FLAG_OPTIONS.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={form.flags.includes(opt.value)}
                  onChange={() => toggleFlag(opt.value)}
                  className="h-4 w-4 rounded border-gray-300 accent-[var(--brand-green-700)]"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Huỷ
          </Button>
          <Button type="submit">{isEdit ? "Lưu thay đổi" : "Thêm sản phẩm"}</Button>
        </div>
      </form>
    </Modal>
  );
}
