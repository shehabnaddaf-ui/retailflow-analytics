import salesData from "@/data/salesData.json";
import inventoryData from "@/data/inventory.json";
import userData from "@/data/user.json";

export type MonthlyDataPoint = { month: string; value: number };
export type ActivityItem = {
  id: string;
  type: "sale" | "inventory";
  title: string;
  detail: string;
  time: string;
};
export type InventoryItem = {
  id: string;
  productName: string;
  category: string;
  sku: string;
  stock: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
};
export type UserProfile = {
  name: string;
  email: string;
  company: string;
  role: string;
};

export const sales = salesData as {
  monthlyRevenue: MonthlyDataPoint[];
  monthlyOrders: MonthlyDataPoint[];
  recentActivity: ActivityItem[];
};

export const inventory = inventoryData as InventoryItem[];
export const defaultUser = userData as UserProfile;

export const DEMO_EMAIL = "admin@retailflow.com";
export const DEMO_PASSWORD = "Retail123";

export const kpiStats = {
  totalRevenue: { value: 124580, change: 12.4, trend: "up" as const },
  monthlyOrders: { value: 1284, change: 8.2, trend: "up" as const },
  inventoryItems: { value: 842, change: 3.1, trend: "up" as const },
  lowStockProducts: { value: 16, change: -4.5, trend: "down" as const },
};
