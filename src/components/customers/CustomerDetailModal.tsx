import type { Customer, Order } from "../../types";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { formatCurrency, formatDate } from "../../lib/format";
import { ORDER_STATUS_META } from "../../lib/orderStatus";

export function CustomerDetailModal({
  customer,
  orders,
  onClose,
}: {
  customer: Customer | null;
  orders: Order[];
  onClose: () => void;
}) {
  if (!customer) return null;

  const customerOrders = orders
    .filter((o) => o.customerId === customer.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const totalSpent = customerOrders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <Modal open={Boolean(customer)} onClose={onClose} title={customer.name} widthClassName="max-w-2xl">
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="mt-0.5 text-sm text-gray-700">{customer.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Điện thoại</p>
            <p className="mt-0.5 text-sm text-gray-700">{customer.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Khu vực</p>
            <p className="mt-0.5 text-sm text-gray-700">{customer.city}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Tham gia</p>
            <p className="mt-0.5 text-sm text-gray-700">{formatDate(customer.createdAt)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-xl bg-brand-cream/60 p-4">
          <div>
            <p className="text-xs text-gray-500">Tổng số đơn</p>
            <p className="text-lg font-semibold text-brand-green-950">{customerOrders.length}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Tổng chi tiêu</p>
            <p className="text-lg font-semibold text-brand-green-950">{formatCurrency(totalSpent)}</p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-gray-400">Lịch sử đơn hàng</p>
          {customerOrders.length === 0 ? (
            <p className="text-sm text-gray-400">Khách hàng chưa có đơn hàng nào.</p>
          ) : (
            <div className="divide-y divide-gray-50 rounded-xl border border-gray-100">
              {customerOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between p-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-700">{o.code}</p>
                    <p className="text-xs text-gray-400">{formatDate(o.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-700">{formatCurrency(o.total)}</span>
                    <Badge tone={ORDER_STATUS_META[o.status].tone}>{ORDER_STATUS_META[o.status].label}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
