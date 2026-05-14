import { StatCard } from "../ui/StatCard.js";

export function StatsGrid(stats = {}) {
  const items = [
    {
      title: "Total Residents",
      value: stats.residents || 0,
      icon: "fa-solid fa-users",
      color: "bg-green-500"
    },
    {
      title: "Active Drivers",
      value: stats.drivers || 0,
      icon: "fa-solid fa-id-badge",
      color: "bg-blue-500"
    },
    {
      title: "Active Collectors",
      value: stats.collectors || 0,
      icon: "fa-solid fa-hard-hat",
      color: "bg-yellow-500"
    },
    {
      title: "Pending Requests",
      value: stats.pending || 0,
      icon: "fa-solid fa-clock",
      color: "bg-red-500"
    },
    {
      title: "Payments Today",
      value: stats.payments || "KSh 0",
      icon: "fa-solid fa-dollar-sign",
      color: "bg-emerald-500"
    }
  ];

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      ${items.map(stat => StatCard(stat)).join("")}
    </div>
  `;
}