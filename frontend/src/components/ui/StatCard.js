export function StatCard({ title, value, icon, color }) {
    return `
      <div class="bg-white p-4 rounded-xl shadow-soft border border-light flex items-center gap-4">
        
        <!-- Icon -->
        <div class="w-12 h-12 flex items-center justify-center rounded-xl ${color}">
          <i class="${icon} text-white text-lg"></i>
        </div>
  
        <!-- Text -->
        <div>
          <p class="text-sm text-black">${title}</p>
          <h2 class="text-xl font-bold">${value}</h2>
        </div>
  
      </div>
    `;
  }