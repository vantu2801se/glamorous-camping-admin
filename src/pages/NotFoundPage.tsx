import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-brand-cream px-4 text-center">
      <Compass size={44} className="text-brand-green-700" />
      <h1 className="text-2xl font-semibold text-brand-green-950">404 - Không tìm thấy trang</h1>
      <p className="text-sm text-gray-500">Trang bạn tìm không tồn tại hoặc đã bị di chuyển.</p>
      <Link
        to="/"
        className="mt-2 rounded-lg bg-brand-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-green-800"
      >
        Về trang tổng quan
      </Link>
    </div>
  );
}
