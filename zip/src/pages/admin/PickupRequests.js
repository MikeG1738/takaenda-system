export function PickupRequests() {
    return `
      <div class="space-y-6">
  
        <!-- Header -->
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold">Pickup Requests</h1>
        </div>
  
        <!-- Table -->
        <div class="bg-white rounded-xl shadow p-4">
          <table class="w-full text-left">
            <thead>
              <tr class="border-b">
                <th class="py-2">ID</th>
                <th>Resident</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
  
            <tbody id="pickupTable">
              <tr>
                <td colspan="5">Loading...</td>
              </tr>
            </tbody>
          </table>
        </div>
  
      </div>
    `;
  }