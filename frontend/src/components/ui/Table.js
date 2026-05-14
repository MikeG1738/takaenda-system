export function Table({ columns, data }) {
    return `
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          
          <!-- Header -->
          <thead>
            <tr class="text-left text-muted border-b">
              ${columns.map(col => `<th class="py-2">${col.label}</th>`).join("")}
            </tr>
          </thead>
  
          <!-- Body -->
          <tbody>
            ${data.map(row => `
              <tr class="border-b hover:bg-gray-50 transition">
                ${columns.map(col => `
                  <td class="py-3">
                    ${col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                `).join("")}
              </tr>
            `).join("")}
          </tbody>
  
        </table>
      </div>
    `;
  }