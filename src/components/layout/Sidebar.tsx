import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Newspaper,
  Store,
  Tent,
  X,
  ChevronsLeft,
} from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { to: "/", label: "Tổng quan", icon: LayoutDashboard, end: true },
  { to: "/products", label: "Sản phẩm", icon: Package },
  { to: "/categories", label: "Danh mục & Thương hiệu", icon: Tags },
  { to: "/orders", label: "Đơn hàng", icon: ShoppingCart },
  { to: "/customers", label: "Khách hàng", icon: Users },
  { to: "/blog", label: "Bài viết", icon: Newspaper },
  { to: "/stores", label: "Cửa hàng", icon: Store },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
};

// Label wrapper: animates away via max-width + opacity instead of an
// instant `hidden` toggle, so the icon column never jumps mid-transition.
function Label({ collapsed, children }: { collapsed: boolean; children: ReactNode }) {
  return (
    <span
      className={clsx(
        "block overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-300 ease-in-out",
        collapsed ? "lg:max-w-0 lg:opacity-0" : "max-w-40 opacity-100"
      )}
    >
      {children}
    </span>
  );
}

export function Sidebar({ open, onClose, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <>
      <div
        className={clsx(
          "fixed inset-0 z-30 bg-black/30 transition-opacity duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden
      />
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden bg-brand-green-950 text-white transition-[transform,width] duration-300 ease-in-out lg:static lg:translate-x-0",
          collapsed ? "lg:w-20" : "lg:w-64",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div
          className={clsx(
            "flex items-center gap-2.5 px-5 py-5",
            collapsed && "lg:justify-center lg:gap-0 lg:px-0"
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gold-500">
            <Tent size={20} className="text-brand-green-950" />
          </div>
          <Label collapsed={collapsed}>
            <p className="whitespace-nowrap text-sm font-semibold leading-tight">Glamorous Camping</p>
            <p className="whitespace-nowrap text-[11px] leading-tight text-white/50">Trang quản trị</p>
          </Label>
          <button
            onClick={onClose}
            className="ml-auto rounded-lg p-1 text-white/60 hover:bg-white/10 lg:hidden cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-3 py-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  collapsed && "lg:justify-center lg:gap-0 lg:px-0",
                  isActive
                    ? "bg-brand-gold-500 text-brand-green-950"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )
              }
            >
              <Icon size={18} className="shrink-0" />
              <Label collapsed={collapsed}>{label}</Label>
            </NavLink>
          ))}
        </nav>

        <button
          onClick={onToggleCollapse}
          className={clsx(
            "hidden items-center gap-2 overflow-hidden border-t border-white/10 px-5 py-3.5 text-xs font-medium text-white/60 hover:bg-white/10 hover:text-white lg:flex cursor-pointer",
            collapsed && "lg:justify-center lg:gap-0 lg:px-0"
          )}
        >
          <ChevronsLeft
            size={16}
            className={clsx(
              "shrink-0 transition-transform duration-300 ease-in-out",
              collapsed && "rotate-180"
            )}
          />
          <Label collapsed={collapsed}>Thu gọn</Label>
        </button>

        <Label collapsed={collapsed}>
          <span className="block px-5 py-4 text-[11px] whitespace-nowrap text-white/40">
            © 2026 Glamorous Camping
          </span>
        </Label>
      </aside>
    </>
  );
}
