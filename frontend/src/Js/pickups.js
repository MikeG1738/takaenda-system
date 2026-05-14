import { openModal, closeModal } from "./modal.js"; // Adjust path if modal.js is in another folder
import { Modal } from "../components/Modal.js";
import { AssignmentForm } from "../components/AssignmentModal.js";

export function setupPickups() {
  loadPickups();
}

function loadPickups() {

  fetch("http://localhost/takaenda-system/backend/public/index.php/pickups/recent", {
    credentials: "include"
  })
    .then(res => res.text()) // 🔥 IMPORTANT FIX
    .then(text => {

      console.log("PICKUPS RAW:", text);

      if (!text) {
        console.warn("Empty pickups response");
        return;
      }

      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (err) {
        console.error("Pickups JSON error:", err);
        return;
      }

      const data = Array.isArray(parsed) ? parsed : parsed.data;

      if (!Array.isArray(data)) {
        console.error("Expected array but got:", parsed);
        return;
      }

      const table = document.getElementById("pickupTable");

      if (!data.length) {
        table.innerHTML = `<tr><td colspan="5">No requests found</td></tr>`;
        return;
      }

      // ... inside loadPickups ...
      table.innerHTML = data.map(item => `
  <tr class="border-b">
    <td class="py-3">${item.id}</td>
    <td>${item.resident ?? "-"}</td>
    <td>
      <span class="px-2 py-1 rounded-full text-sm ${item.status === "awaiting_payment" ? "bg-yellow-100 text-yellow-700" :
          (item.status === "approved" || item.status === "paid") ? "bg-blue-100 text-blue-700" :
            item.status === "assigned" ? "bg-purple-100 text-purple-700" :
              item.status === "completed" ? "bg-green-100 text-green-700" :
                "bg-gray-100 text-gray-700"
        }">
        ${item.status}
      </span>
    </td>
    <td>${item.date ?? "-"}</td>

    <td class="space-x-2">
      ${(item.status === "approved" || item.status === "paid") ? `
        <button data-id="${item.id}" class="assignBtn text-blue-600 font-medium hover:underline">
          Assign 
        </button>
      ` : ""}

      ${item.status === "assigned" ? `
        <button data-id="${item.id}" class="completeBtn text-green-600 font-medium hover:underline">
          Complete
        </button>
      ` : ""}

      ${item.status === "awaiting_payment" ? `
        <span class="text-gray-400 text-xs italic">Waiting for payment</span>
      ` : ""}
    </td>
  </tr>
`).join("");

      // Don't forget to attach the new Assign event
      attachAssignEvents();
      attachCompleteEvents();

    })
    .catch(err => console.error("Fetch error:", err));

}
// Function to handle the Assign Button click
async function openAssignmentModal(pickupId) {
  try {
    // 1. Fetch available resources
    const res = await fetch("http://localhost/takaenda-system/backend/public/index.php/assignments/resources", {
      credentials: "include"
    });
    const result = await res.json();
    console.log("RESOURCES RAW:", result);
    if (result.status !== "success") throw new Error("Could not load resources");

    // 2. Open the standard Modal with our form
    openModal(
      Modal({
        title: `Assign Resources to Request #${pickupId}`,
        content: AssignmentForm(result.data)
      })
    );
    

    // 3. Attach Events
    const form = document.getElementById("assignmentForm");
    form.onsubmit = async (e) => {
      e.preventDefault();

      // Collect selected collector IDs
      const collectorIds = Array.from(document.querySelectorAll('input[name="collectors"]:checked'))
        .map(cb => cb.value);

      if (collectorIds.length === 0) {
        alert("Please select at least one collector.");
        return;
      }

      const payload = {
        pickup_id: pickupId,
        truck_id: document.getElementById("assignTruck").value,
        driver_id: document.getElementById("assignDriver").value,
        collector_ids: collectorIds
      };

      // 4. Send to Backend
      const response = await fetch("http://localhost/takaenda-system/backend/public/index.php/assignments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include"
      });

      const final = await response.json();
      if (final.status === "success") {
        alert("Assigned successfully! 🚛");
        closeModal();
        loadPickups(); // Refresh the table
      }
    };

    document.getElementById("closeAssignModal").onclick = closeModal;

  } catch (err) {
    console.error(err);
    alert("Error loading resources.");
  }
}

function attachAssignEvents() {
  document.querySelectorAll(".assignBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;

      // Log for debugging
      console.log("Opening assignment for ID:", id);

      // CALL THE MODAL FUNCTION HERE (Inside the listener)
      openAssignmentModal(id);
    });
  });
  // REMOVE THE EXTRA CALL FROM HERE
}

// ✅ COMPLETE
function attachCompleteEvents() {

  document.querySelectorAll(".completeBtn").forEach(btn => {
    btn.addEventListener("click", async () => {

      const id = btn.dataset.id;

      try {
        const res = await fetch(
          "http://localhost/takaenda-system/backend/public/index.php/pickups/update",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ id, status: "completed" })
          }
        );

        const text = await res.text();
        console.log("COMPLETE RAW:", text);

        let data;
        try {
          data = JSON.parse(text);
        } catch (err) {
          console.error("Complete JSON error:", err);
          return;
        }

        if (data.status === "success") {
          loadPickups();
        }

      } catch (err) {
        console.error(err);
      }

    });
  });
}

