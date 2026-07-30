import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { BlogFormModal } from "../components/blog/BlogFormModal";
import { formatDate } from "../lib/format";
import type { BlogPost } from "../types";

export function BlogPage() {
  const { blogPosts, removeBlogPost } = useData();
  const [formOpen, setFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deletingPost, setDeletingPost] = useState<BlogPost | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{blogPosts.length} bài viết</p>
        <Button
          icon={<Plus size={16} />}
          onClick={() => {
            setEditingPost(null);
            setFormOpen(true);
          }}
        >
          Thêm bài viết
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {blogPosts.map((post) => (
          <div key={post.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <img src={post.image} alt={post.title} className="h-40 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="gold">{post.category}</Badge>
                <span className="text-xs text-gray-400">{formatDate(post.date)}</span>
              </div>
              <h3 className="mt-2 line-clamp-2 font-semibold text-brand-green-950">{post.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-gray-500">{post.excerpt}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">{post.author}</span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setEditingPost(post);
                      setFormOpen(true);
                    }}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-brand-green-700 cursor-pointer"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => setDeletingPost(post)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BlogFormModal open={formOpen} onClose={() => setFormOpen(false)} post={editingPost} />

      <ConfirmDialog
        open={Boolean(deletingPost)}
        title="Xoá bài viết"
        message={`Bạn có chắc muốn xoá bài viết "${deletingPost?.title}"?`}
        onCancel={() => setDeletingPost(null)}
        onConfirm={() => {
          if (deletingPost) removeBlogPost(deletingPost.id);
          setDeletingPost(null);
        }}
      />
    </div>
  );
}
