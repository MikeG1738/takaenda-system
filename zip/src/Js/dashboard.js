import { Modal } from "../components/Modal.js";
import { AddPickupForm } from "../components/AddPickupForm.js";
import { openModal, closeModal } from "./modal.js";

async function loadStats() {
    try {
        const res = await fetch("http://localhost/takaenda-system/backend/public/index.php/stats", {
            credentials: "include"
        });

        const text = await res.text(); // safer
        console.log("STATS RAW:", text);

        const data = JSON.parse(text);
        console.log(data);

    } catch (err) {
        console.error("Stats error:", err);
    }
}

async function loadRecent() {
    console.log("Load recent pickups...");
}

export function setupDashboard() {
    loadStats();
    loadRecent();

    const btn = document.getElementById("requestPickupBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {

        openModal(
            Modal({
                title: "Request Pickup",
                content: AddPickupForm()
            })
        );

        // Attach AFTER modal renders
        setTimeout(() => {

            const cancelBtn = document.getElementById("cancelBtn");
            if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

            const form = document.getElementById("pickupForm");

            if (!form) {
                console.error("Form not found");
                return;
            }

            form.addEventListener("submit", async (e) => {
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

                console.log("SENDING:", payload);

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

                    const text = await res.text();
                    console.log("SERVER RESPONSE:", text);

                    const data = JSON.parse(text);

                    if (data.status === "success") {
                        closeModal();
                        loadRecent();
                    } else {
                        alert(data.message);
                    }

                } catch (err) {
                    console.error("Fetch error:", err);
                }
            });

        }, 50); // 
    });
}