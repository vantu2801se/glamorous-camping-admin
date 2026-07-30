import { useMemo, useState } from "react";
import { Eye, Search } from "lucide-react";
import { useData } from "../context/DataContext";
import { Badge } from "../components/ui/Badge";
import { Pagination } from "../components/ui/Pagination";
import { EmptyState } from "../components/ui/EmptyState";
import { OrderDetailDrawer } from "../components/orders/OrderDetailDrawer";
import { formatCurrency, formatDate } from "../lib/format";
import { ORDER_STATUS_META, ORDER_STATUS_ORDER } from "../lib/orderStatus";
import type { Order, OrderStatus } from "../types";

const PAGE_SIZE = 8;

export function OrdersPage() {
  const { orders } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "">("");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...orders]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((o) => {
        if (q && !o.code.toLowerCase().includes(q) && !o.customerName.toLowerCase().includes(q)) {
          return false;
        }
        if (statusFilter && o.status !== statusFilter) return false;
        return true;
      });
  }, [orders, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const liveSelectedOrder = selectedOrder ? orders.find((o) => o.id === selectedOrder.id) ?? null : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setStatusFilter("");
            setPage(1);
          }}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
            statusFilter === ""
              ? "bg-brand-green-700 text-white"
              : "bg-white text-gray-500 border border-gray-200 hover:border-brand-green-600"
          }`}
        >
          Tất cả ({orders.length})
        </button>
        {ORDER_STATUS_ORDER.map((status) => (
          <button
            key={status}
            onClick={() => {
              setStatusFilter(status);
              setPage(1);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
              statusFilter === status
                ? "bg-brand-green-700 text-white"
                : "bg-white text-gray-500 border border-gray-200 hover:border-brand-green-600"
            }`}
          >
            {ORDER_STATUS_META[status].label} ({orders.filter((o) => o.status === status).length})
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-4">
          <div className="relative max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Tìm theo mã đơn hoặc tên khách hàng..."
              className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>

        {paged.length === 0 ? (
          <EmptyState title="Không tìm thấy đơn hàng nào" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="px-4 py-3 font-medium">Mã đơn</th>
                  <th className="px-4 py-3 font-medium">Khách hàng</th>
                  <th className="px-4 py-3 font-medium">Ngày đặt</th>
                  <th className="px-4 py-3 font-medium">Sản phẩm</th>
                  <th className="px-4 py-3 font-medium">Tổng tiền</th>
                  <th className="px-4 py-3 font-medium">Trạng thái</th>
                  <th className="px-4 py-3 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paged.map((o) => (
                  <tr key={o.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3 font-medium text-gray-700">{o.code}</td>
                    <td className="px-4 py-3 text-gray-600">{o.customerName}</td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3 text-gray-500">{o.items.length} sản phẩm</td>
                    <td className="px-4 py-3 font-medium text-gray-700">{formatCurrency(o.total)}</td>
                    <td className="px-4 py-3">
                      <Badge tone={ORDER_STATUS_META[o.status].tone}>
                        {ORDER_STATUS_META[o.status].label}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-green-700 hover:bg-brand-green-700/10 cursor-pointer"
                      >
                        <Eye size={14} />
                        Chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <OrderDetailDrawer order={liveSelectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
}
