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

    document.getElementById("addEmployeeForm").addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const role = document.getElementById("role").value;

      console.log({ name, email, password, role });

      closeModal();
    });

  });
}