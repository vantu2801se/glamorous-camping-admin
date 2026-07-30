export type Spec = {
  label: string;
  value: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  image: string;
  description: string;
};

export type ProductFlag = "new" | "featured" | "flash";

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  brand: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  shortDescription: string;
  description: string;
  specs: Spec[];
  rating: number;
  reviewCount: number;
  stock: number;
  flags: ProductFlag[];
  createdAt: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  date: string;
  author: string;
  category: string;
};

export type StoreLocation = {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipping"
  | "completed"
  | "cancelled";

export type PaymentMethod = "cod" | "bank_transfer" | "card";

export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  code: string;
  customerId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  createdAt: string;
  note?: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  createdAt: string;
  status: "active" | "blocked";
};

export type AdminUser = {
  email: string;
  name: string;
  role: string;
};
