export function DriverDashboard() {
    return `
      <div class="space-y-6">
  
        <!-- 🔹 STATS -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white p-4 rounded-xl shadow">
            <h3 class="text-gray-500 text-sm">Assigned Tasks</h3>
            <p id="assignedCount" class="text-2xl font-bold">0</p>
          </div>
  
          <div class="bg-white p-4 rounded-xl shadow">
            <h3 class="text-gray-500 text-sm">Completed Today</h3>
            <p id="completedCount" class="text-2xl font-bold">0</p>
          </div>
        </div>
  
        <!-- 🔹 CURRENT JOB -->
        <div class="bg-white p-5 rounded-xl shadow">
          <h2 class="text-lg font-semibold mb-3"><i class="Current Job</h2>
  
          <div id="currentJob">
            <p class="text-gray-500">No active job</p>
          </div>
        </div>
  
        <!-- 🔹 TASK LIST -->
        <div class="bg-white p-5 rounded-xl shadow mt-4">
          <h2 class="text-lg font-semibold mb-3">Assigned Tasks</h2>
  
          <div id="taskList" class="space-y-3">
            <p class="text-gray-500">No tasks available</p>
          </div>
        </div>
  
      </div>
    `;
  }