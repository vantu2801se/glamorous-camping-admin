import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Wallet, ShoppingBag, Users, Package, TriangleAlert } from "lucide-react";
import { useData } from "../context/DataContext";
import { StatCard } from "../components/ui/StatCard";
import { Badge } from "../components/ui/Badge";
import { formatCurrency, formatDate } from "../lib/format";
import { ORDER_STATUS_META } from "../lib/orderStatus";

export function DashboardPage() {
  const { orders, products, customers } = useData();

  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== "cancelled");
    const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
    const lowStock = products.filter((p) => p.stock <= 8).length;
    return {
      revenue,
      orderCount: orders.length,
      customerCount: customers.length,
      productCount: products.length,
      lowStock,
    };
  }, [orders, products, customers]);

  const monthlyRevenue = useMemo(() => {
    const map = new Map<string, number>();
    orders
      .filter((o) => o.status !== "cancelled")
      .forEach((o) => {
        const key = o.createdAt.slice(0, 7);
        map.set(key, (map.get(key) ?? 0) + o.total);
      });
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({
        month: month.slice(5) + "/" + month.slice(2, 4),
        total,
      }));
  }, [orders]);

  const topProducts = useMemo(() => {
    const soldMap = new Map<string, number>();
    orders.forEach((o) => {
      if (o.status === "cancelled") return;
      o.items.forEach((item) => {
        soldMap.set(item.productId, (soldMap.get(item.productId) ?? 0) + item.quantity);
      });
    });
    return Array.from(soldMap.entries())
      .map(([productId, qty]) => ({
        product: products.find((p) => p.id === productId),
        qty,
      }))
      .filter((x) => x.product)
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  }, [orders, products]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 6),
    [orders]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Doanh thu (chưa huỷ)"
          value={formatCurrency(stats.revenue)}
          icon={<Wallet size={20} />}
          accent="green"
        />
        <StatCard
          label="Tổng đơn hàng"
          value={String(stats.orderCount)}
          icon={<ShoppingBag size={20} />}
          accent="gold"
        />
        <StatCard
          label="Khách hàng"
          value={String(stats.customerCount)}
          icon={<Users size={20} />}
          accent="blue"
        />
        <StatCard
          label="Sản phẩm sắp hết hàng"
          value={String(stats.lowStock)}
          icon={<TriangleAlert size={20} />}
          accent="red"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-sm font-semibold text-brand-green-950">Doanh thu theo tháng</h3>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f5233" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#2f5233" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1_000_000)}tr`}
                  width={45}
                />
                <Tooltip
                  formatter={(value) =>
                    formatCurrency(Number(Array.isArray(value) ? value[0] : value ?? 0))
                  }
                  contentStyle={{ borderRadius: 12, border: "1px solid #eee", fontSize: 13 }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#2f5233"
                  strokeWidth={2}
                  fill="url(#revenueFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-brand-green-950">Sản phẩm bán chạy</h3>
          <div className="mt-4 space-y-3">
            {topProducts.map(({ product, qty }, idx) => (
              <div key={product!.id} className="flex items-center gap-3">
                <span className="w-5 text-xs font-semibold text-gray-400">{idx + 1}</span>
                <img
                  src={product!.image}
                  alt={product!.name}
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-700">{product!.name}</p>
                  <p className="text-xs text-gray-400">{qty} đã bán</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-brand-green-950">Đơn hàng gần đây</h3>
            <Link to="/orders" className="text-xs font-medium text-brand-green-700 hover:underline">
              Xem tất cả
            </Link>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-gray-400">
                  <th className="pb-2 font-medium">Mã đơn</th>
                  <th className="pb-2 font-medium">Khách hàng</th>
                  <th className="pb-2 font-medium">Ngày</th>
                  <th className="pb-2 font-medium">Tổng tiền</th>
                  <th className="pb-2 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2.5 font-medium text-gray-700">{o.code}</td>
                    <td className="py-2.5 text-gray-600">{o.customerName}</td>
                    <td className="py-2.5 text-gray-500">{formatDate(o.createdAt)}</td>
                    <td className="py-2.5 font-medium text-gray-700">{formatCurrency(o.total)}</td>
                    <td className="py-2.5">
                      <Badge tone={ORDER_STATUS_META[o.status].tone}>
                        {ORDER_STATUS_META[o.status].label}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-brand-green-950">Đơn theo trạng thái</h3>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={(Object.keys(ORDER_STATUS_META) as Array<keyof typeof ORDER_STATUS_META>).map(
                  (status) => ({
                    status: ORDER_STATUS_META[status].label,
                    count: orders.filter((o) => o.status === status).length,
                  })
                )}
                layout="vertical"
                margin={{ left: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
                <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="status"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={80}
                />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee", fontSize: 13 }} />
                <Bar dataKey="count" fill="#c9963f" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
            <Package size={13} />
            {stats.productCount} sản phẩm đang kinh doanh
          </div>
        </div>
      </div>
    </div>
  );
}
