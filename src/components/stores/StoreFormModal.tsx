import { useEffect, useState } from "react";
import type { StoreLocation } from "../../types";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useData } from "../../context/DataContext";

type StoreFormModalProps = {
  open: boolean;
  onClose: () => void;
  store?: StoreLocation | null;
};

const EMPTY_FORM = { name: "", city: "", address: "", phone: "", hours: "8:30 - 21:30 (Tất cả các ngày)" };

export function StoreFormModal({ open, onClose, store }: StoreFormModalProps) {
  const { addStore, updateStore } = useData();
  const [form, setForm] = useState(EMPTY_FORM);
  const isEdit = Boolean(store);

  useEffect(() => {
    if (store) {
      setForm({
        name: store.name,
        city: store.city,
        address: store.address,
        phone: store.phone,
        hours: store.hours,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [store, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: StoreLocation = {
      id: store?.id ?? `store-${Date.now()}`,
      name: form.name.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      hours: form.hours.trim(),
    };

    if (isEdit && store) {
      updateStore(store.id, payload);
    } else {
      addStore(payload);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Chỉnh sửa cửa hàng" : "Thêm cửa hàng mới"} widthClassName="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tên cửa hàng</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Glamorous Camping - Cầu Giấy"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Tỉnh/Thành phố</label>
          <input
            required
            value={form.city}
            onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            placeholder="Hà Nội"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Địa chỉ</label>
          <input
            required
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Số điện thoại</label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Giờ mở cửa</label>
            <input
              required
              value={form.hours}
              onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Huỷ
          </Button>
          <Button type="submit">{isEdit ? "Lưu thay đổi" : "Thêm cửa hàng"}</Button>
        </div>
      </form>
    </Modal>
  );
}
