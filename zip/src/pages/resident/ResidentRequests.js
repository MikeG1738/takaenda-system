export function ResidentRequests() {
    return `
      <div class="space-y-6">
  
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold">My Requests</h1>
  
          <button 
            id="requestPickupBtn"
            class="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            + Request Pickup
          </button>
        </div>
  
        <div id="requestsTable">
          <!-- Table will load here -->
        </div>
  
      </div>
    `;
  }