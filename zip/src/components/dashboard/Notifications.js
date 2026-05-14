export function Notifications() {

    const notifications = [
      {
        message: "New pickup request from Alice Brown",
        time: "2 min ago",
        type: "info"
      },
      {
        message: "Payment received from John Doe",
        time: "10 min ago",
        type: "success"
      },
      {
        message: "Truck #12 needs maintenance",
        time: "1 hour ago",
        type: "warning"
      }
    ];
  
    function getColor(type) {
      if (type === "success") return "bg-green-100 text-green-600";
      if (type === "warning") return "bg-yellow-100 text-yellow-600";
      return "bg-blue-100 text-blue-600";
    }
  
    return `
      <div class="bg-white p-4 rounded-xl shadow-soft border border-light">
  
        <!-- Header -->
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-sm font-semibold">Notifications</h2>
        </div>
  
        <!-- List -->
        <div class="space-y-3">
          ${notifications.map(n => `
            <div class="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition">
              
              <!-- Indicator -->
              <div class="w-2 h-2 mt-2 rounded-full ${getColor(n.type)}"></div>
  
              <!-- Content -->
              <div class="flex-1">
                <p class="text-sm">${n.message}</p>
                <span class="text-xs text-muted">${n.time}</span>
              </div>
  
            </div>
          `).join("")}
        </div>
  
      </div>
    `;
  }