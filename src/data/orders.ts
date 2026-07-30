import type { Order, OrderItem, OrderStatus, PaymentMethod } from "../types";
import { products } from "./products";
import { customers } from "./customers";

const STATUS_CYCLE: OrderStatus[] = [
  "completed",
  "completed",
  "completed",
  "shipping",
  "confirmed",
  "pending",
  "cancelled",
  "completed",
];

const PAYMENT_CYCLE: PaymentMethod[] = ["cod", "bank_transfer", "card", "cod", "bank_transfer"];

const ADDRESS_BY_CITY: Record<string, string> = {
  "Hà Nội": "Số 12 Trần Duy Hưng, Cầu Giấy",
  "TP. Hồ Chí Minh": "Số 88 Nguyễn Huệ, Quận 1",
  "Đà Nẵng": "Số 45 Bạch Đằng, Hải Châu",
  "Hải Phòng": "Số 20 Lạch Tray, Ngô Quyền",
  "Cần Thơ": "Số 15 Hòa Bình, Ninh Kiều",
  "Nha Trang": "Số 30 Trần Phú, Nha Trang",
  "Đà Lạt": "Số 5 Nguyễn Chí Thanh, Đà Lạt",
};

function pad(n: number, len = 3) {
  return String(n).padStart(len, "0");
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildOrders(): Order[] {
  const orders: Order[] = [];
  const orderCount = 42;
  const startDate = "2026-01-08";

  for (let i = 0; i < orderCount; i++) {
    const customer = customers[i % customers.length];
    const itemCount = 1 + (i % 3);
    const items: OrderItem[] = [];
    let subtotal = 0;

    for (let j = 0; j < itemCount; j++) {
      const product = products[(i * 3 + j * 7) % products.length];
      const quantity = 1 + ((i + j) % 2);
      items.push({
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      });
      subtotal += product.price * quantity;
    }

    const shippingFee = subtotal >= 2000000 ? 0 : 35000;
    const total = subtotal + shippingFee;
    const status = STATUS_CYCLE[i % STATUS_CYCLE.length];
    const paymentMethod = PAYMENT_CYCLE[i % PAYMENT_CYCLE.length];
    const createdAt = addDays(startDate, i * 4 + (i % 5));

    orders.push({
      id: `ord-${pad(i + 1)}`,
      code: `GC${pad(i + 1, 5)}`,
      customerId: customer.id,
      customerName: customer.name,
      phone: customer.phone,
      address: ADDRESS_BY_CITY[customer.city] ?? "Địa chỉ giao hàng",
      city: customer.city,
      items,
      subtotal,
      shippingFee,
      total,
      status,
      paymentMethod,
      createdAt,
    });
  }

  return orders;
}

export const orders: Order[] = buildOrders();
