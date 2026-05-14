import { StatCard } from "../ui/StatCard.js";

export function StatsGrid(stats = {}) {
  const ops = stats.operations || {};
  const res = stats.resources || {};
  const fin = stats.financials || {};

  const sections = [
    { title: "Residents", value: stats.residents || 0, icon: "fa-users", color: "bg-green-500" },
    
    // Operations Group
    { title: "Pending (Unpaid)", value: ops.awaiting_payment || 0, icon: "fa-clock", color: "bg-yellow-500" },
    { title: "Paid Requests", value: ops.paid || 0, icon: "fa-check-circle", color: "bg-blue-500" },
    { title: "Total Requests", value: ops.total_requests || 0, icon: "fa-list", color: "bg-gray-500" },

    // Resources Group
    { title: "Drivers", value: res.drivers || 0, icon: "fa-truck", color: "bg-indigo-500" },
    { title: "Collectors", value: res.collectors || 0, icon: "fa-hard-hat", color: "bg-orange-500" },

    // Financials Group
    { title: "Paid Today", value: `KES ${fin.paid_today || 0}`, icon: "fa-money-bill-wave", color: "bg-emerald-500" },
    { title: "Total Revenue", value: `KES ${fin.total_paid || 0}`, icon: "fa-coins", color: "bg-teal-600" },
    { title: "Pending Revenue", value: `KES ${fin.pending || 0}`, icon: "fa-hand-holding-usd", color: "bg-red-400" }
  ];

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${sections.map(s => StatCard(s)).join("")}
    </div>
  `;
}