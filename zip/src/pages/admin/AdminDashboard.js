import { Table } from "../../components/ui/Table.js";
import { SectionCard } from "../../components/ui/SectionCard.js";
import { StatusBadge } from "../../components/ui/StatusBadge.js";
import { StatsGrid } from "../../components/dashboard/StatsGrid.js";
import { Notifications } from "../../components/dashboard/Notifications.js";

import {
  getDashboardStats,
  getRecentPickups,
  getRecentPayments
} from "../../services/dashboardService.js";

export async function AdminDashboard() {

  // Fetch data
  const statsRes = await getDashboardStats();
  const pickupsRes = await getRecentPickups();
  const paymentsRes = await getRecentPayments();

  const stats = statsRes.data || {};
  const pickups = pickupsRes.data || [];
  const payments = paymentsRes.data || [];

  // Columns
  const pickupColumns = [
    { label: "ID", key: "id" },
    { label: "Resident", key: "resident" },
    {
      label: "Status",
      key: "status",
      render: (value) => StatusBadge(value)
    },
    { label: "Date", key: "date" }
  ];

  const paymentColumns = [
    { label: "ID", key: "id" },
    { label: "Resident", key: "resident" },
    { label: "Amount", key: "amount" },
    {
      label: "Status",
      key: "status",
      render: (value) => StatusBadge(value)
    }
  ];

  return `
    <div class="space-y-6">

      <h1 class="text-2xl font-bold">Admin Dashboard</h1>

      ${StatsGrid(stats)}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

        ${SectionCard({
          title: "Recent Pickup Requests",
          content: Table({ columns: pickupColumns, data: pickups })
        })}

        ${SectionCard({
          title: "Recent Payments",
          content: Table({ columns: paymentColumns, data: payments })
        })}

      </div>

      ${Notifications()}

    </div>
  `;
}