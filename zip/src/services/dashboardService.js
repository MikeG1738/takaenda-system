import { apiRequest } from "./api.js";

export async function getDashboardStats() {
  return await apiRequest("/dashboard/stats");
}

export async function getRecentPickups() {
  return await apiRequest("/pickups/recent");
}

export async function getRecentPayments() {
  return await apiRequest("/payments/recent");
}