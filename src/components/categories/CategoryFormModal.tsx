import { useEffect, useState } from "react";
import type { Category } from "../../types";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useData } from "../../context/DataContext";
import { slugify } from "../../lib/format";

type CategoryFormModalProps = {
  open: boolean;
  onClose: () => void;
  category?: Category | null;
};

const EMPTY_FORM = { name: "", shortName: "", image: "", description: "" };

export function CategoryFormModal({ open, onClose, category }: CategoryFormModalProps) {
  const { addCategory, updateCategory } = useData();
  const [form, setForm] = useState(EMPTY_FORM);
  const isEdit = Boolean(category);

  useEffect(() => {
    if (category) {
      setForm({
        name: category.name,
        shortName: category.shortName,
        image: category.image,
        description: category.description,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [category, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = category?.slug ?? slugify(form.name);
    const payload: Category = {
      id: category?.id ?? `cat-${slug}`,
      slug,
      name: form.name.trim(),
      shortName: form.shortName.trim() || form.name.trim(),
      image: form.image.trim() || `https://picsum.photos/seed/${slug}/400/300`,
      description: form.description.trim(),
    };

    if (isEdit && category) {
      updateCategory(category.id, payload);
    } else {
      addCategory(payload);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"} widthClassName="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tên danh mục</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            placeholder="Lều Trại"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tên rút gọn</label>
          <input
            value={form.shortName}
            onChange={(e) => setForm((f) => ({ ...f, shortName: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            placeholder="Lều Trại"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Ảnh minh hoạ (URL)</label>
          <input
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            placeholder="Để trống sẽ dùng ảnh minh hoạ ngẫu nhiên"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Mô tả</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Huỷ
          </Button>
          <Button type="submit">{isEdit ? "Lưu thay đổi" : "Thêm danh mục"}</Button>
        </div>
      </form>
    </Modal>
  );
}
