import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

const TITLES: Record<string, string> = {
  "/": "Tổng quan",
  "/products": "Quản lý sản phẩm",
  "/categories": "Danh mục & Thương hiệu",
  "/orders": "Quản lý đơn hàng",
  "/customers": "Quản lý khách hàng",
  "/blog": "Bài viết",
  "/stores": "Hệ thống cửa hàng",
};

const COLLAPSE_STORAGE_KEY = "gc_admin_sidebar_collapsed";

function resolveTitle(pathname: string): string {
  if (TITLES[pathname]) return TITLES[pathname];
  const base = "/" + pathname.split("/")[1];
  return TITLES[base] ?? "Glamorous Camping Admin";
}

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(COLLAPSE_STORAGE_KEY) === "1"
  );
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem(COLLAPSE_STORAGE_KEY, collapsed ? "1" : "0");
  }, [collapsed]);

  return (
    <div className="flex min-h-screen bg-brand-cream">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
      />
      <div className="flex min-h-screen flex-1 flex-col lg:pl-0">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          onCollapseClick={() => setCollapsed((v) => !v)}
          collapsed={collapsed}
          title={resolveTitle(location.pathname)}
        />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
