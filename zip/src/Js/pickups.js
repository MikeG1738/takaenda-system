export function setupPickups() {

    loadPickups();
  
  }
  
  function loadPickups() {
  
    fetch("http://localhost/takaenda-system/backend/public/index.php/pickups/recent", {
      credentials: "include"
    })
    .then(res => res.json())
    .then(data => {
  
      const table = document.getElementById("pickupTable");
  
      if (!data.data || data.data.length === 0) {
        table.innerHTML = `<tr><td colspan="5">No requests found</td></tr>`;
        return;
      }
  
      table.innerHTML = data.data.map(item => `
        <tr class="border-b">
          <td class="py-3">${item.id}</td>
          <td>${item.resident}</td>
          <td>
            <span class="px-2 py-1 rounded-full text-sm ${
              item.status === "pending" ? "bg-yellow-100 text-yellow-700" :
              item.status === "approved" ? "bg-blue-100 text-blue-700" :
              "bg-green-100 text-green-700"
            }">
              ${item.status}
            </span>
          </td>
          <td>${item.date}</td>
          <td class="space-x-2">
            <button data-id="${item.id}" class="approveBtn text-blue-600">Approve</button>
            <button data-id="${item.id}" class="completeBtn text-green-600">Complete</button>
          </td>
        </tr>
      `).join("");
  
      attachActions();
    });
  }
  
  function attachActions() {
  
    document.querySelectorAll(".approveBtn").forEach(btn => {
      btn.addEventListener("click", () => updateStatus(btn.dataset.id, "approved"));
    });
  
    document.querySelectorAll(".completeBtn").forEach(btn => {
      btn.addEventListener("click", () => updateStatus(btn.dataset.id, "completed"));
    });
  
  }
  
  function updateStatus(id, status) {
  
    fetch("http://localhost/takaenda-system/backend/public/index.php/pickups/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, status })
    })
    .then(res => res.json())
    .then(() => loadPickups());
  
  }
