import { useState } from "react";
import { MapPin, Pencil, Phone, Plus, Clock, Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { Button } from "../components/ui/Button";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { StoreFormModal } from "../components/stores/StoreFormModal";
import type { StoreLocation } from "../types";

export function StoresPage() {
  const { stores, removeStore } = useData();
  const [formOpen, setFormOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<StoreLocation | null>(null);
  const [deletingStore, setDeletingStore] = useState<StoreLocation | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{stores.length} cửa hàng</p>
        <Button
          icon={<Plus size={16} />}
          onClick={() => {
            setEditingStore(null);
            setFormOpen(true);
          }}
        >
          Thêm cửa hàng
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stores.map((s) => (
          <div key={s.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-brand-gold-600">{s.city}</p>
                <h3 className="mt-0.5 font-semibold text-brand-green-950">{s.name}</h3>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setEditingStore(s);
                    setFormOpen(true);
                  }}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-brand-green-700 cursor-pointer"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeletingStore(s)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="mt-3 space-y-2 text-sm text-gray-600">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-green-700" />
                {s.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-brand-green-700" />
                {s.phone}
              </p>
              <p className="flex items-center gap-2">
                <Clock size={15} className="text-brand-green-700" />
                {s.hours}
              </p>
            </div>
          </div>
        ))}
      </div>

      <StoreFormModal open={formOpen} onClose={() => setFormOpen(false)} store={editingStore} />

      <ConfirmDialog
        open={Boolean(deletingStore)}
        title="Xoá cửa hàng"
        message={`Bạn có chắc muốn xoá cửa hàng "${deletingStore?.name}"?`}
        onCancel={() => setDeletingStore(null)}
        onConfirm={() => {
          if (deletingStore) removeStore(deletingStore.id);
          setDeletingStore(null);
        }}
      />
    </div>
  );
}
