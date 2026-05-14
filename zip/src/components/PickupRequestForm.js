import { Modal } from "./Modal.js";

export function PickupRequestForm() {
  const content = `
    <form id="pickupForm" class="space-y-3">

      <input name="waste_type" placeholder="Waste Type" class="w-full border p-2 rounded" required />

      <textarea name="description" placeholder="Description" class="w-full border p-2 rounded"></textarea>

      <input name="location" placeholder="Location" class="w-full border p-2 rounded" required />

      <select name="area" class="w-full border p-2 rounded" required>
        <option value="">Select Area</option>
        <option>Donholm</option>
        <option>Outering</option>
        <option>Karen</option>
        <option>Upperhill</option>
        <option>Roysambu</option>
        <option>Kasarani</option>
        <option>Langata</option>
        <option>Embakasi</option>
      </select>

      <input type="date" name="preferred_date" class="w-full border p-2 rounded" required />

      <label>
        <input type="checkbox" name="is_urgent" />
        Urgent
      </label>

      <div class="flex justify-end gap-2">
        <button type="button" id="closeModal">Cancel</button>
        <button type="submit" class="bg-primary text-white px-3 py-2 rounded">
          Submit
        </button>
      </div>

    </form>
  `;

  return Modal({
    title: "Request Pickup",
    content
  });
}