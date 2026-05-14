export function StatusBadge(status) {
    let color = "bg-gray-100 text-gray-600";
  
    if (status === "pending") {
      color = "bg-yellow-100 text-yellow-600";
    } else if (status === "approved" || status === "completed") {
      color = "bg-green-100 text-green-600";
    }
  
    return `
      <span class="px-2 py-1 text-xs rounded-full ${color}">
        ${status}
      </span>
    `;
  }