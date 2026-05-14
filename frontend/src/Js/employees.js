import { Modal } from "../components/Modal.js";
import { AddEmployeeForm } from "../components/AddEmployeeForm.js";
import { openModal, closeModal } from "./modal.js";

export function setupEmployees() {

  const btn = document.getElementById("addEmployeeBtn");

  if (!btn) return;

  btn.addEventListener("click", () => {

    openModal(
      Modal({
        title: "Add Employee",
        content: AddEmployeeForm()
      })
    );

    document.getElementById("cancelBtn").addEventListener("click", closeModal);

    document.getElementById("addEmployeeForm").addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = {
        full_name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phone: document.getElementById("phone").value,
        zone: document.getElementById("zone").value,
        role: document.getElementById("role").value
      };

      console.log("Sending:", payload);

      try {
        const res = await fetch("http://localhost/takaenda-system/backend/public/index.php/employees/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include", // 🔥 IMPORTANT
          body: JSON.stringify(payload)
        });

        const result = await res.json();

        if (result.status === "success") {
          closeModal();
          loadEmployees();
        } else {
          alert(result.message);
        }

      } catch (err) {
        console.error("Error:", err);
      }
    });

  });

  const table = document.getElementById("employeesTable");

  async function loadEmployees() {
    try {
      const res = await fetch("http://localhost/takaenda-system/backend/public/index.php/employees", {
        credentials: "include"
      });
      const json = await res.json();

      // Check if the status is success and if we have data
      const employees = json.data || [];

      if (!employees.length) {
        table.innerHTML = `<tr><td colspan="4" class="text-center p-4">No employees found</td></tr>`;
        return;
      }

      table.innerHTML = employees.map(emp => `
        <tr class="border-b hover:bg-gray-50">
          <td class="p-3">${emp.full_name}</td>
          <td class="p-3">${emp.email}</td>
          <td class="p-3 capitalize">${emp.role}</td>
          <td class="p-3">
              <span class="px-2 py-1 text-xs rounded-full ${emp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
                  ${emp.status || 'active'}
              </span>
          </td>
        </tr>
      `).join("");
    } catch (err) {
      console.error("Failed to load employees:", err);
      table.innerHTML = `<tr><td colspan="4" class="text-center text-red-500 p-4">Error loading data</td></tr>`;
    }
  }

  //CALL IT WHEN PAGE LOADS
  loadEmployees();
}