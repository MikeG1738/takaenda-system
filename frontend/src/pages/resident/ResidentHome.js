export function ResidentHome() {
    return `
      <div class="space-y-6">
  
        <!-- Balance -->
        <div class="bg-white p-6 rounded-xl shadow">
          <h2 class="text-lg font-semibold">My Balance</h2>
          <p class="text-2xl font-bold text-green-600">KES 0</p>
        </div>
  
        <!-- Payment History Preview -->
        <div class="bg-white p-6 rounded-xl shadow">
          <div class="flex justify-between">
            <h2 class="font-semibold">Recent Payments</h2>
            <a href="/payments" data-link class="text-blue-600 text-sm">View All</a>
          </div>
  
          <div id="paymentPreview"></div>
        </div>
  
        <!-- Tracker -->
        <div class="bg-white p-6 rounded-xl shadow">
          <h2 class="font-semibold">Latest Pickup</h2>
          <div id="pickupTracker"></div>
        </div>
  
      </div>
    `;
  }