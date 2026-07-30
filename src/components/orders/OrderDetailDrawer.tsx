import type { Order } from "../../types";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { formatCurrency, formatDateTime } from "../../lib/format";
import { ORDER_STATUS_META, ORDER_STATUS_ORDER, PAYMENT_METHOD_LABEL } from "../../lib/orderStatus";
import { useData } from "../../context/DataContext";

export function OrderDetailDrawer({ order, onClose }: { order: Order | null; onClose: () => void }) {
  const { updateOrderStatus } = useData();

  return (
    <Modal open={Boolean(order)} onClose={onClose} title={`Đơn hàng ${order?.code ?? ""}`} widthClassName="max-w-2xl">
      {order && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">Khách hàng</p>
              <p className="mt-1 text-sm font-medium text-gray-700">{order.customerName}</p>
              <p className="text-sm text-gray-500">{order.phone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">Địa chỉ giao hàng</p>
              <p className="mt-1 text-sm text-gray-700">{order.address}</p>
              <p className="text-sm text-gray-500">{order.city}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">Ngày đặt</p>
              <p className="mt-1 text-sm text-gray-700">{formatDateTime(order.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">Thanh toán</p>
              <p className="mt-1 text-sm text-gray-700">{PAYMENT_METHOD_LABEL[order.paymentMethod]}</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-wide text-gray-400">Sản phẩm</p>
            <div className="divide-y divide-gray-50 rounded-xl border border-gray-100">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3">
                  <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-700">{item.name}</p>
                    <p className="text-xs text-gray-400">
                      {formatCurrency(item.price)} x {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl bg-brand-cream/60 p-4 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Tạm tính</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Phí vận chuyển</span>
              <span>{order.shippingFee === 0 ? "Miễn phí" : formatCurrency(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-1.5 font-semibold text-brand-green-950">
              <span>Tổng cộng</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-wide text-gray-400">Trạng thái đơn hàng</p>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUS_ORDER.map((status) => (
                <button
                  key={status}
                  onClick={() => updateOrderStatus(order.id, status)}
                  className="cursor-pointer"
                >
                  {status === order.status ? (
                    <Badge tone={ORDER_STATUS_META[status].tone}>{ORDER_STATUS_META[status].label}</Badge>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-500 hover:border-brand-green-600 hover:text-brand-green-700">
                      {ORDER_STATUS_META[status].label}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
