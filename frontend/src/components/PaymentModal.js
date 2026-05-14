export function PaymentModal(payment) {
  return `
    <div class="space-y-4">

      <p><strong>Waste:</strong> ${payment.waste_type}</p>
      <p><strong>Location:</strong> ${payment.location}</p>
      <p><strong>Amount:</strong> KES ${payment.amount}</p>

      <div class="flex justify-end gap-3">
        <button id="cancelPaymentBtn">Cancel</button>
        <button id="confirmPaymentBtn" class="bg-green-600 text-white px-3 py-1 rounded">
          Confirm Payment
        </button>
      </div>

    </div>
  `;
}