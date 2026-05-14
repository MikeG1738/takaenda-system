import { Modal } from "../components/Modal.js";
import { AddPickupForm } from "../components/AddPickupForm.js";
import { openModal, closeModal } from "./modal.js";
import { PaymentModal } from "../components/PaymentModal.js";

let allRequests = [];

export function setupResidentRequests() {

  loadRequests();

  // OPEN MODAL
  const btn = document.getElementById("requestPickupBtn");

  if (btn) {
    btn.addEventListener("click", () => {

      openModal(
        Modal({
          title: "Request Pickup",
          content: AddPickupForm()
        })
      );

      setTimeout(() => {

        const cancelBtn = document.getElementById("cancelBtn");
        if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

        const form = document.getElementById("pickupForm");

        if (form) {
          form.onsubmit = async (e) => {
            e.preventDefault();

            const payload = {
              preferred_date: document.getElementById("preferredDate").value,
              waste_type: document.getElementById("wasteType").value,
              location: document.getElementById("location").value,
              area: document.getElementById("area").value,
              zone: document.getElementById("zone").value,
              description: document.getElementById("description").value,
              is_urgent: document.getElementById("isUrgent").checked ? 1 : 0
            };

            try {
              const res = await fetch(
                "http://localhost/takaenda-system/backend/public/index.php/pickups/create",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  credentials: "include",
                  body: JSON.stringify(payload)
                }
              );

              const data = await res.json();

              if (data.status === "success") {
                closeModal();
                loadRequests();
              } else {
                alert(data.message);
              }

            } catch (err) {
              console.error(err);
            }
          };
        }

      }, 50);
    });
  }

  // FILTERS
  document.querySelectorAll(".filterBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      renderRequests(filter);
    });
  });
}


// ✅ FIXED FETCH REQUESTS
async function loadRequests() {
  try {

    const res = await fetch(
      "http://localhost/takaenda-system/backend/public/index.php/pickups/user",
      { credentials: "include" }
    );

    const text = await res.text();
    console.log("REQUESTS RAW:", text);

    if (!text || text.startsWith("<")) {
      console.error("Invalid backend response:", text);
      return;
    }

    let resData;
    try {
      resData = JSON.parse(text);
    } catch (err) {
      console.error("JSON parse error:", err);
      return;
    }

    // 🔥 MAIN FIX
    allRequests = resData.data || [];

    renderRequests("all");

  } catch (err) {
    console.error(err);
  }
}


// RENDER REQUEST CARDS
function renderRequests(filter) {
  const container = document.getElementById("requestsContainer");
  if (!container) return;

  container.innerHTML = "<p class='text-gray-400'>Loading...</p>";

  let filtered = allRequests;
  if (filter !== "all") {
    filtered = allRequests.filter(r => r.status === filter);
  }

  if (!filtered.length) {
    container.innerHTML = "<p class='text-gray-500'>No requests found</p>";
    return;
  }

  container.innerHTML = filtered.map(req => {
    // Logic: Is it paid?
    const isPaid = req.payment_status === "paid";
    const isCancelled = req.status === "cancelled";

    return `
    <div class="bg-white p-4 rounded-xl shadow space-y-3">
      <div class="flex justify-between items-center">
        <h2 class="font-semibold text-lg">
          <i class="fa-solid fa-trash text-primary"></i> ${req.waste_type}
        </h2>
      </div>

      <div class="text-sm text-gray-600 space-y-1">
        <p><i class="fa-solid fa-location-dot text-primary"></i> ${req.location}</p>
        <p><i class="fa-solid fa-calendar text-primary"></i> ${req.preferred_date}</p>
      </div>

      <div class="flex gap-2">
        ${statusBadge(req.status)}
        ${req.is_urgent == 1 ? `<span class="px-2 py-1 text-xs rounded bg-red-100 text-red-600">Urgent</span>` : ""}
      </div>

      <div class="flex justify-between items-center pt-2 border-t">
        <button onclick="window.location.hash='/payments'" class="text-blue-600 text-sm font-medium">
          View Receipt
        </button>

        <div class="flex gap-3">
          ${!isPaid && !isCancelled ? `
            <button class="text-green-600 text-sm payBtn font-bold" data-id="${req.id}">
              Pay KES 500 →
            </button>
            <button class="text-red-600 text-sm cancelBtn" data-id="${req.id}">
              Cancel
            </button>
          ` : ""}
          
          ${isPaid ? `<span class="text-xs text-gray-400 italic">Paid</span>` : ""}
        </div>
      </div>
    </div>
  `;
  }).join("");

  attachCancelEvents();
  attachPaymentEvents();
}


// CANCEL BUTTON EVENTS
function attachCancelEvents() {

  document.querySelectorAll(".cancelBtn").forEach(btn => {
    btn.addEventListener("click", async () => {

      const id = btn.dataset.id;

      const confirmCancel = confirm("Cancel this request?");
      if (!confirmCancel) return;

      try {
        const res = await fetch(
          "http://localhost/takaenda-system/backend/public/index.php/pickups/cancel",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ id })
          }
        );

        const data = await res.json();

        if (data.status === "success") {
          loadRequests();
        } else {
          alert(data.message);
        }

      } catch (err) {
        console.error(err);
      }
    });
  });
}
function attachPaymentEvents() {

  document.querySelectorAll(".payBtn").forEach(btn => {
    btn.onclick = async () => {

      const pickupId = btn.dataset.id;

      try {
        const res = await fetch(
          "http://localhost/takaenda-system/backend/public/index.php/payments/user",
          { credentials: "include" }
        );

        const data = await res.json();

        const payments = data.data || [];

        const payment = payments.find(p => p.pickup_id == pickupId);

        if (!payment) {
          alert("No payment found");
          return;
        }

        openModal(
          Modal({
            title: "Payment Receipt",
            content: PaymentModal(payment)
          })
        );

        setTimeout(() => {

          document.getElementById("confirmPaymentBtn")
            ?.addEventListener("click", async () => {

              const res = await fetch(
                "http://localhost/takaenda-system/backend/public/index.php/payments/mark-paid",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  credentials: "include",
                  body: JSON.stringify({ id: payment.id })
                }
              );

              const result = await res.json();

              if (result.status === "success") {
                alert("Payment successful ✅");
                closeModal();
                loadRequests();
              }

            });

        }, 50);

      } catch (err) {
        console.error(err);
      }
    };
  });
}
function paymentBadge(status) {

  if (!status) return ""; // no payment yet

  if (status === "paid") {
    return `<span class="px-2 py-1 text-xs rounded bg-green-100 text-green-600">
      Paid
    </span>`;
  }

  if (status === "unpaid") {
    return `<span class="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-700">
      Unpaid
    </span>`;
  }

  return "";
}
// STATUS BADGES
function statusBadge(status) {
  if (!status || status.trim() === "") return "";

  // Map "awaiting_payment" to the "Pending" look
  if (status === "pending" || status === "awaiting_payment") {
    return `<span class="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-700">Awaiting Payment</span>`;
  }

  if (status === "paid" || status === "approved") {
    return `<span class="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">Ready for Collection</span>`;
  }

  if (status === "assigned") {
    return `<span class="px-2 py-1 text-xs rounded bg-purple-100 text-purple-700">Driver Assigned</span>`;
  }

  if (status === "completed") {
    return `<span class="px-2 py-1 text-xs rounded bg-green-100 text-green-700">Completed</span>`;
  }

  if (status === "cancelled") {
    return `<span class="px-2 py-1 text-xs rounded bg-gray-200 text-gray-700">Cancelled</span>`;
  }

  return `<span class="px-2 py-1 text-xs rounded bg-gray-100 text-gray-500">${status}</span>`;
}
