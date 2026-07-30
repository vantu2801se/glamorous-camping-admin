import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { BlogPost, Category, Customer, Order, Product, StoreLocation } from "../types";
import { products as seedProducts } from "../data/products";
import { categories as seedCategories } from "../data/categories";
import { brands as seedBrands } from "../data/brands";
import { stores as seedStores } from "../data/stores";
import { blogPosts as seedBlogPosts } from "../data/blog";
import { orders as seedOrders } from "../data/orders";
import { customers as seedCustomers } from "../data/customers";

const STORAGE_KEY = "gc_admin_data_v1";

type DataState = {
  products: Product[];
  categories: Category[];
  brands: string[];
  stores: StoreLocation[];
  blogPosts: BlogPost[];
  orders: Order[];
  customers: Customer[];
};

function seedState(): DataState {
  return {
    products: seedProducts,
    categories: seedCategories,
    brands: seedBrands,
    stores: seedStores,
    blogPosts: seedBlogPosts,
    orders: seedOrders,
    customers: seedCustomers,
  };
}

function loadState(): DataState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as DataState;
  } catch {
    // ignore corrupted storage, fall back to seed
  }
  return seedState();
}

type DataContextValue = DataState & {
  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  removeProduct: (id: string) => void;

  addCategory: (category: Category) => void;
  updateCategory: (id: string, patch: Partial<Category>) => void;
  removeCategory: (id: string) => void;

  addBrand: (name: string) => void;
  removeBrand: (name: string) => void;

  addStore: (store: StoreLocation) => void;
  updateStore: (id: string, patch: Partial<StoreLocation>) => void;
  removeStore: (id: string) => void;

  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (id: string, patch: Partial<BlogPost>) => void;
  removeBlogPost: (id: string) => void;

  updateOrderStatus: (id: string, status: Order["status"]) => void;

  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, patch: Partial<Customer>) => void;

  resetData: () => void;
};

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DataState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value: DataContextValue = {
    ...state,

    addProduct: (product) =>
      setState((s) => ({ ...s, products: [product, ...s.products] })),
    updateProduct: (id, patch) =>
      setState((s) => ({
        ...s,
        products: s.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      })),
    removeProduct: (id) =>
      setState((s) => ({ ...s, products: s.products.filter((p) => p.id !== id) })),

    addCategory: (category) =>
      setState((s) => ({ ...s, categories: [...s.categories, category] })),
    updateCategory: (id, patch) =>
      setState((s) => ({
        ...s,
        categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      })),
    removeCategory: (id) =>
      setState((s) => ({ ...s, categories: s.categories.filter((c) => c.id !== id) })),

    addBrand: (name) =>
      setState((s) => (s.brands.includes(name) ? s : { ...s, brands: [...s.brands, name] })),
    removeBrand: (name) =>
      setState((s) => ({ ...s, brands: s.brands.filter((b) => b !== name) })),

    addStore: (store) => setState((s) => ({ ...s, stores: [...s.stores, store] })),
    updateStore: (id, patch) =>
      setState((s) => ({
        ...s,
        stores: s.stores.map((st) => (st.id === id ? { ...st, ...patch } : st)),
      })),
    removeStore: (id) =>
      setState((s) => ({ ...s, stores: s.stores.filter((st) => st.id !== id) })),

    addBlogPost: (post) => setState((s) => ({ ...s, blogPosts: [post, ...s.blogPosts] })),
    updateBlogPost: (id, patch) =>
      setState((s) => ({
        ...s,
        blogPosts: s.blogPosts.map((b) => (b.id === id ? { ...b, ...patch } : b)),
      })),
    removeBlogPost: (id) =>
      setState((s) => ({ ...s, blogPosts: s.blogPosts.filter((b) => b.id !== id) })),

    updateOrderStatus: (id, status) =>
      setState((s) => ({
        ...s,
        orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      })),

    addCustomer: (customer) =>
      setState((s) => ({ ...s, customers: [customer, ...s.customers] })),
    updateCustomer: (id, patch) =>
      setState((s) => ({
        ...s,
        customers: s.customers.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      })),

    resetData: () => setState(seedState()),
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
