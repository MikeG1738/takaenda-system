export function Employees() {
    return `
      <div class="space-y-6">
  
        <!-- Header -->
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold">Employees</h1>
  
          <button 
            id="addEmployeeBtn"
            class="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Employee
          </button>
        </div>
  
        <!-- Table -->
        <div class="bg-white rounded-xl shadow p-4">
          <table class="w-full text-left">
            <thead>
              <tr class="border-b">
                <th class="py-2">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
  
            <tbody id="employeesTable">
              <tr>
                <td class="py-3">No data yet</td>
              </tr>
            </tbody>
          </table>
        </div>
  
      </div>
    `;
  }