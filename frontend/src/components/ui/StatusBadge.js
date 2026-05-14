export function StatusBadge(status) {
  // Normalize the status to lowercase and handle nulls
  const s = (status || "").toLowerCase();
  
  let colors = "bg-gray-100 text-gray-700"; // Default (Gray)

  if (s === "awaiting_payment") {
    colors = "bg-yellow-100 text-yellow-700 border border-yellow-200";
  } else if (s === "paid" || s === "approved") {
    colors = "bg-blue-100 text-blue-700 border border-blue-200";
  } else if (s === "assigned") {
    colors = "bg-purple-100 text-purple-700 border border-purple-200";
  } else if (s === "completed") {
    colors = "bg-green-100 text-green-700 border border-green-200";
  }

  // Replace underscores with spaces for a cleaner look (e.g., "Awaiting Payment")
  const label = s.replace("_", " ");

  return `<span class="px-2 py-1 rounded-full text-xs font-medium capitalize ${colors}">
    ${label}
  </span>`;
}