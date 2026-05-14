export function AddPickupForm() {
    return `
      <form id="pickupForm" class="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
  
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-sm font-medium">Preferred Date</label>
            <input type="date" id="preferredDate" class="w-full border rounded-lg p-2" required />
          </div>
  
          <div>
            <label class="text-sm font-medium">Waste Type</label>
            <select id="wasteType" class="w-full border rounded-lg p-2">
              <option value="General">General</option>
              <option value="Recyclable">Recyclable</option>
              <option value="Organic">Organic</option>
              <option value="Bulky">Bulky</option>
            </select>
          </div>
        </div>
  
        <div>
          <label class="text-sm font-medium">Location</label>
          <input type="text" id="location" class="w-full border rounded-lg p-2" placeholder="House / Street" required />
        </div>
  
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-sm font-medium">Area</label>
            <input type="text" id="area" class="w-full border rounded-lg p-2" placeholder="Westlands" />
          </div>
  
          <div>
            <label class="text-sm font-medium">Zone</label>
            <select id="zone" class="w-full border rounded-lg p-2">
              <option value="Zone A">ZONE A</option>
              <option value="Zone B">ZONE B</option>
              <option value="Zone C">ZONE C</option>
              <option value="Zone D">ZONE D</option>
            </select>
          </div>
        </div>
  
        <div>
          <label class="text-sm font-medium">Description</label>
          <textarea id="description" class="w-full border rounded-lg p-2" rows="2"></textarea>
        </div>
  
        <div class="flex items-center gap-2">
          <input type="checkbox" id="isUrgent" />
          <label class="text-sm">Urgent</label>
        </div>
  
        <!-- Sticky footer -->
        <div class="sticky bottom-0 bg-white pt-3 flex justify-end gap-3">
          <button type="button" id="cancelBtn" class="px-4 py-2 rounded-lg bg-gray-200">
            Cancel
          </button>
  
          <button type="submit" class="px-4 py-2 rounded-lg bg-green-600 text-white">
            Request
          </button>
        </div>
  
      </form>
    `;
  }