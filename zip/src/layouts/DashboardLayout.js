import { Sidebar } from "./sidebar.js";
import { Topbar } from "./topbar.js";

export function DashboardLayout({ title, role, content, user, isCollapsed }) {
  return `
    <div class="flex h-screen bg-background">
      
      ${Sidebar({ isCollapsed, role })}

      <div class="flex flex-col flex-1">
        
        ${Topbar({ title, user })}

        <main class="flex-1 overflow-y-auto p-6">
          ${content}
        </main>

      </div>
    </div>
    <div id="modal-root"></div>
  `;
}