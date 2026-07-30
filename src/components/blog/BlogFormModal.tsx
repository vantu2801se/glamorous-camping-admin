import { useEffect, useState } from "react";
import type { BlogPost } from "../../types";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useData } from "../../context/DataContext";
import { slugify } from "../../lib/format";

type BlogFormModalProps = {
  open: boolean;
  onClose: () => void;
  post?: BlogPost | null;
};

const EMPTY_FORM = {
  title: "",
  excerpt: "",
  image: "",
  date: new Date().toISOString().slice(0, 10),
  author: "Đội ngũ Glamorous Camping",
  category: "",
  content: "",
};

export function BlogFormModal({ open, onClose, post }: BlogFormModalProps) {
  const { addBlogPost, updateBlogPost } = useData();
  const [form, setForm] = useState(EMPTY_FORM);
  const isEdit = Boolean(post);

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        excerpt: post.excerpt,
        image: post.image,
        date: post.date,
        author: post.author,
        category: post.category,
        content: post.content.join("\n\n"),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [post, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = post?.slug ?? slugify(form.title);
    const payload: BlogPost = {
      id: post?.id ?? `blog-${slug}`,
      slug,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      image: form.image.trim() || `https://picsum.photos/seed/${slug}/640/400`,
      date: form.date,
      author: form.author.trim(),
      category: form.category.trim(),
      content: form.content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };

    if (isEdit && post) {
      updateBlogPost(post.id, payload);
    } else {
      addBlogPost(payload);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Chỉnh sửa bài viết" : "Thêm bài viết mới"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tiêu đề</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tóm tắt</label>
          <textarea
            required
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Chuyên mục</label>
            <input
              required
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              placeholder="Kinh nghiệm"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Ngày đăng</label>
            <input
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Ảnh bìa (URL)</label>
          <input
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            placeholder="Để trống sẽ dùng ảnh minh hoạ ngẫu nhiên"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Nội dung (mỗi đoạn cách nhau 1 dòng trống)
          </label>
          <textarea
            required
            rows={6}
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Huỷ
          </Button>
          <Button type="submit">{isEdit ? "Lưu thay đổi" : "Đăng bài"}</Button>
        </div>
      </form>
    </Modal>
  );
}
