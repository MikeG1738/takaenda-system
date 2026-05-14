let payments = [];

export function setupPayments() {
  loadPayments();
}

async function loadPayments() {
  try {
    const res = await fetch(
      "http://localhost/takaenda-system/backend/public/index.php/payments/user",
      {
        credentials: "include"
      }
    );

    const result = await res.json();

    // ✅ FIX: extract actual array
    payments = result.data || [];

    renderPayments();

  } catch (err) {
    console.error("Load payments error:", err);
  }
}

function renderPayments() {

  const container = document.getElementById("paymentsContainer");

  // ✅ FIX: prevent crash
  if (!container) return;

  if (!payments.length) {
    container.innerHTML = "<p class='text-gray-500'>No payments yet</p>";
    return;
  }

  container.innerHTML = payments.map(p => `

    <div class="bg-white p-4 rounded-xl shadow flex justify-between items-center">

      <div>
        <p class="font-semibold">${p.waste_type || "Pickup Payment"}</p>
        <p class="text-sm text-gray-500">${p.location || "N/A"}</p>
      </div>

      <div class="text-right">
        <p class="font-bold">KES ${p.amount}</p>

        ${
          p.status === "paid"
            ? `<span class="text-green-600 text-sm">Paid</span>`
            : `<button class="payBtn text-blue-600 text-sm" data-id="${p.id}">Mark Paid</button>`
        }
      </div>

    </div>

  `).join("");

  attachPaymentEvents();
}

function attachPaymentEvents() {

  document.querySelectorAll(".payBtn").forEach(btn => {
    btn.addEventListener("click", async () => {

      const id = btn.dataset.id;

      try {
        const res = await fetch(
          "http://localhost/takaenda-system/backend/public/index.php/payments/mark-paid",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ id })
          }
        );

        const data = await res.json();

        if (data.status === "success") {
          loadPayments(); // refresh UI
        } else {
          alert("Payment failed");
        }

      } catch (err) {
        console.error("Payment error:", err);
      }

    });
  });

}