export function Topbar({ title, user }) {
  return `
    <header class="h-16 bg-white border-b flex items-center justify-between px-6">

      <div class="flex items-center gap-4">
        <button id="toggleSidebar" class="text-lg">
          <i class="fa-solid fa-bars"></i>
        </button>

        <h1 class="text-lg font-semibold">${title}</h1>
      </div>

      <div class="flex items-center gap-3">
        <div class="w-9 h-9 bg-green-100 text-green-700 flex items-center justify-center rounded-full font-semibold">
          ${user?.email?.charAt(0).toUpperCase() || "U"}
        </div>

        <span class="text-sm font-medium">
          ${user?.email || "User"}
        </span>
      </div>

    </header>
  `;
}