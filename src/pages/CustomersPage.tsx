import { useMemo, useState } from "react";
import { Search, ShieldBan, ShieldCheck } from "lucide-react";
import { useData } from "../context/DataContext";
import { Badge } from "../components/ui/Badge";
import { Pagination } from "../components/ui/Pagination";
import { EmptyState } from "../components/ui/EmptyState";
import { CustomerDetailModal } from "../components/customers/CustomerDetailModal";
import { formatCurrency, formatDate } from "../lib/format";
import type { Customer } from "../types";

const PAGE_SIZE = 10;

export function CustomersPage() {
  const { customers, orders, updateCustomer } = useData();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Customer | null>(null);

  const customerStats = useMemo(() => {
    const map = new Map<string, { totalOrders: number; totalSpent: number }>();
    orders.forEach((o) => {
      const entry = map.get(o.customerId) ?? { totalOrders: 0, totalSpent: 0 };
      entry.totalOrders += 1;
      if (o.status !== "cancelled") entry.totalSpent += o.total;
      map.set(o.customerId, entry);
    });
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [customers, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-4">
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
              placeholder="Tìm theo tên, email hoặc SĐT..."
              className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
            />
          </div>
        </div>

        {paged.length === 0 ? (
          <EmptyState title="Không tìm thấy khách hàng nào" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="px-4 py-3 font-medium">Khách hàng</th>
                  <th className="px-4 py-3 font-medium">Khu vực</th>
                  <th className="px-4 py-3 font-medium">Đơn hàng</th>
                  <th className="px-4 py-3 font-medium">Tổng chi tiêu</th>
                  <th className="px-4 py-3 font-medium">Trạng thái</th>
                  <th className="px-4 py-3 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paged.map((c) => {
                  const stats = customerStats.get(c.id) ?? { totalOrders: 0, totalSpent: 0 };
                  return (
                    <tr key={c.id} className="hover:bg-brand-cream/40">
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelected(c)}
                          className="text-left cursor-pointer"
                        >
                          <p className="font-medium text-gray-700 hover:text-brand-green-700">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.email}</p>
                        </button>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{c.city}</td>
                      <td className="px-4 py-3 text-gray-600">{stats.totalOrders}</td>
                      <td className="px-4 py-3 font-medium text-gray-700">
                        {formatCurrency(stats.totalSpent)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={c.status === "active" ? "green" : "red"}>
                          {c.status === "active" ? "Hoạt động" : "Đã chặn"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() =>
                            updateCustomer(c.id, {
                              status: c.status === "active" ? "blocked" : "active",
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100 cursor-pointer"
                        >
                          {c.status === "active" ? (
                            <>
                              <ShieldBan size={14} /> Chặn
                            </>
                          ) : (
                            <>
                              <ShieldCheck size={14} /> Bỏ chặn
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <p className="text-xs text-gray-400">
        Khách hàng gần nhất tham gia: {formatDate(customers[customers.length - 1]?.createdAt ?? "")}
      </p>

      <CustomerDetailModal customer={selected} orders={orders} onClose={() => setSelected(null)} />
    </div>
  );
}
