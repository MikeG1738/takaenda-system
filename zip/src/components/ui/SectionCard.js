export function SectionCard({ title, content }) {
    return `
      <div class="bg-white p-4 rounded-xl shadow-soft border border-light">
        
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-sm font-semibold">${title}</h2>
          <button class="text-sm text-primary">View All →</button>
        </div>
  
        ${content}
  
      </div>
    `;
  }