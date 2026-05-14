export function openModal(html) {
  const root = document.getElementById("modal-root");

  root.innerHTML = html;

  document.getElementById("closeModal").addEventListener("click", closeModal);

  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") {
      closeModal();
    }
  });
}

export function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}