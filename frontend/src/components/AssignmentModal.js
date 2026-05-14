export function AssignmentForm(resources) {
    const { trucks, drivers, collectors } = resources;
  
    return `
      <form id="assignmentForm" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Select Truck</label>
          <select id="assignTruck" class="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
            <option value="">-- Choose a Truck --</option>
            ${trucks.map(t => `<option value="${t.id}">${t.plate_number} (${t.truck_type})</option>`).join('')}
          </select>
        </div>
  
        <div>
          <label class="block text-sm font-medium text-gray-700">Select Driver</label>
          <select id="assignDriver" class="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
            <option value="">-- Choose a Driver --</option>
            ${drivers.map(d => `<option value="${d.id}">${d.full_name}</option>`).join('')}
          </select>
        </div>
  
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Select Collectors (Min 1)</label>
          <div class="max-h-40 overflow-y-auto border rounded-lg p-2 space-y-2">
            ${collectors.map(c => `
              <label class="flex items-center space-x-3 p-1 hover:bg-gray-50 cursor-pointer">
                <input type="checkbox" name="collectors" value="${c.id}" class="rounded text-blue-600">
                <span class="text-sm text-gray-600">${c.full_name}</span>
              </label>
            `).join('')}
          </div>
        </div>
  
        <div class="flex justify-end gap-3 pt-4 border-t">
          <button type="button" id="closeAssignModal" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Confirm Assignment</button>
        </div>
      </form>
    `;
  }