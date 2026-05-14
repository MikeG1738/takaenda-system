export function AddEmployeeForm() {
  return `
      <form id="addEmployeeForm" class="space-y-4">
        
        <div>
          <label class="text-sm font-medium">Full Name</label>
          <input type="text" id="name" class="w-full border rounded-lg p-3" required />
        </div>
  
        <div>
          <label class="text-sm font-medium">Email</label>
          <input type="email" id="email" class="w-full border rounded-lg p-3" required />
        </div>
        <div>
          <label class="text-sm font-medium">Phone Number</label>
          <input type="text" id="phone" class="w-full border rounded-lg p-3" required />
        </div>
  
        <div>
          <label class="text-sm font-medium">Password</label>
          <input type="password" id="password" class="w-full border rounded-lg p-3" required />
        </div>
        <div>
          <label class="text-sm font-medium">Zone</label>
          <select id="zone" class="w-full border rounded-lg p-3">
  <option value="East">East</option>
  <option value="West">West</option>
  <option value="North">North</option>
  <option value="South">South</option>
</select>
        </div>
  
        <div>
          <label class="text-sm font-medium">Role</label>
          <select id="role" class="w-full border rounded-lg p-3">
            <option value="driver">Driver</option>
            <option value="collector">Collector</option>
          </select>
        </div>
  
        <div class="flex justify-end gap-3 pt-4">
          <button type="button" id="cancelBtn" class="px-4 py-2 rounded-lg bg-gray-200">
            Cancel
          </button>
  
          <button type="submit" class="px-4 py-2 rounded-lg bg-green-600 text-white">
            Save
          </button>
        </div>
  
      </form>
    `;
}
