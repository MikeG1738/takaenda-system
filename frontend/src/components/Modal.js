export function Modal({ title, content }) {
  return `
    <div id="modalOverlay" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div class="bg-white w-full max-w-lg rounded-xl shadow-lg relative flex flex-col max-h-[90vh]">

        <!-- Header -->
        <div class="flex justify-between items-center p-4 border-b">
          <h2 class="text-lg font-semibold">${title}</h2>
          <button id="closeModal" class="text-gray-500 text-xl">&times;</button>
        </div>

        <!-- Content (scrollable) -->
        <div class="p-4 overflow-y-auto">
          ${content}
        </div>

      </div>
    </div>
  `;
}