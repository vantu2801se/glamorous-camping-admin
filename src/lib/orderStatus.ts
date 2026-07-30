import type { OrderStatus, PaymentMethod } from "../types";

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; tone: "green" | "gold" | "red" | "gray" | "blue" }> = {
  pending: { label: "Chờ xác nhận", tone: "gray" },
  confirmed: { label: "Đã xác nhận", tone: "blue" },
  shipping: { label: "Đang giao", tone: "gold" },
  completed: { label: "Hoàn tất", tone: "green" },
  cancelled: { label: "Đã huỷ", tone: "red" },
};

export const ORDER_STATUS_ORDER: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipping",
  "completed",
  "cancelled",
];

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  cod: "Thanh toán khi nhận hàng",
  bank_transfer: "Chuyển khoản ngân hàng",
  card: "Thẻ tín dụng/ghi nợ",
};
