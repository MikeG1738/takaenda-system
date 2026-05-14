import { menuConfig } from "../config/menuConfig.js";

export function Sidebar({ isCollapsed, role }) {
  const menu = menuConfig[role] || [];
  const currentPath = window.location.pathname;

  return `
    <aside class="${isCollapsed ? "w-20" : "w-64"} h-screen bg-white border-r transition-all duration-300 flex flex-col">
      
      <div class="p-4 flex items-center justify-center">
        <i class="fa-solid fa-recycle text-xl"></i>
      </div>

      <div class="flex-1 overflow-y-auto px-2 space-y-4">

        ${menu.map(section => `
          <div>
            ${!isCollapsed ? `<p class="text-xs text-gray-400 px-3 mb-2">${section.title}</p>` : ""}

            <div class="space-y-1">
              ${section.items.map(item => {
                const isActive = currentPath === item.path;

                return `
                  <a href="${item.path}" data-link
                    class="flex items-center gap-3 px-3 py-2 rounded-xl transition
                    ${isActive ? "bg-green-600 text-white" : "hover:bg-green-100"}">

                    <i class="${item.icon} text-lg"></i>
                    ${!isCollapsed ? `<span class="text-sm">${item.label}</span>` : ""}
                  </a>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}

      </div>
    </aside>
  `;
}