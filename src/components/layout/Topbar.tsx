import { useState } from "react";
import { Menu, LogOut, ChevronDown, User, PanelLeftClose } from "lucide-react";
import clsx from "clsx";
import { useAuth } from "../../context/AuthContext";

type TopbarProps = {
  onMenuClick: () => void;
  onCollapseClick: () => void;
  collapsed: boolean;
  title: string;
};

export function Topbar({ onMenuClick, onCollapseClick, collapsed, title }: TopbarProps) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 bg-white/90 px-4 py-3.5 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 lg:hidden cursor-pointer"
        >
          <Menu size={20} />
        </button>
        <button
          onClick={onCollapseClick}
          title={collapsed ? "Mở rộng thanh điều hướng" : "Thu gọn thanh điều hướng"}
          className="hidden rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 lg:block cursor-pointer"
        >
          <PanelLeftClose
            size={20}
            className={clsx("transition-transform duration-300 ease-in-out", collapsed && "rotate-180")}
          />
        </button>
        <h1 className="ml-1 text-lg font-semibold text-brand-green-950">{title}</h1>
      </div>

      <div className="relative">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-gray-100 cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-700 text-sm font-semibold text-white">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-medium leading-tight text-brand-green-950">{user?.name}</p>
            <p className="text-xs leading-tight text-gray-400">{user?.role}</p>
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-gray-100 bg-white py-2 shadow-lg">
              <div className="border-b border-gray-100 px-4 py-2.5">
                <p className="flex items-center gap-1.5 text-sm font-medium text-brand-green-950">
                  <User size={14} /> {user?.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-gray-400">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut size={16} />
                Đăng xuất
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
