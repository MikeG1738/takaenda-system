export function ResidentRequests() {
  return `
    <div class="space-y-6">

      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">My Requests</h1>

        <button 
          id="requestPickupBtn"
          class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Request Pickup
        </button>
      </div>

      <!-- Filters -->
      <div class="flex gap-2">
        <button class="filterBtn px-3 py-1 rounded-lg bg-gray-200" data-filter="all">All</button>
        <button class="filterBtn px-3 py-1 rounded-lg bg-gray-200" data-filter="pending">Pending</button>
        <button class="filterBtn px-3 py-1 rounded-lg bg-gray-200" data-filter="assigned">Assigned</button>
        <button class="filterBtn px-3 py-1 rounded-lg bg-gray-200" data-filter="completed">Completed</button>
      </div>

      <!-- Cards -->
      <div id="requestsContainer" class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <p>Loading requests...</p>
      </div>

    </div>
  `;
}