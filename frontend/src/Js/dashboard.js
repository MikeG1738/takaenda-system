import { Modal } from "../components/Modal.js";
import { AddPickupForm } from "../components/AddPickupForm.js";
import { openModal, closeModal } from "./modal.js";
import { getDashboardStats } from "../services/dashboardService.js";

async function loadStats() {
    try {
        const statsRes = await getDashboardStats();
        const data = statsRes.data;

        if (!data) {
            console.warn("No data received in stats response");
            return;
        }

        renderStats(data);
    } catch (err) {
        console.error("Stats loading failed:", err);
    }
}

function renderStats(data) {
    // Helper to safely update text if element exists
    const safeSetText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.innerText = value;
    };

    safeSetText("residentsCount", data.residents || 0);
    safeSetText("pendingCount", data.operations?.pending || 0);
    safeSetText("paidCount", data.operations?.paid || 0);
    safeSetText("totalRequests", data.operations?.total || 0);
    safeSetText("driversCount", data.resources?.drivers || 0);
    safeSetText("collectorsCount", data.resources?.collectors || 0);

    // Using KES as per your request
    safeSetText("paidToday", "KES " + (data.financials?.paid_today || 0));
    safeSetText("totalPaid", "KES " + (data.financials?.total_paid || 0));
    safeSetText("pendingPayments", "KES " + (data.financials?.pending || 0));
}

// ... rest of loadRecent and setupDashboard stay the same ...
async function loadRecent() {
    console.log("Load recent pickups...");

    try {
        const res = await fetch(
            "http://localhost/takaenda-system/backend/public/index.php/pickups/recent",
            { credentials: "include" }
        );

        const text = await res.text();
        console.log("RECENT RAW:", text);

        if (!text) return;

        let parsed;
        try {
            parsed = JSON.parse(text);
        } catch (err) {
            console.error("Recent JSON error:", err);
            return;
        }

        const data = Array.isArray(parsed) ? parsed : parsed.data;

        if (!Array.isArray(data)) {
            console.warn("Recent pickups not array:", parsed);
            return;
        }

        console.log("Recent pickups:", data);

        // TODO: render recent pickups if needed

    } catch (err) {
        console.error("Recent fetch error:", err);
    }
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

                    let data;
                    try {
                        data = JSON.parse(text);
                    } catch (err) {
                        console.error("Create JSON error:", err);
                        return;
                    }

                    if (data.status === "success") {
                        closeModal();
                        loadRecent();
                    } else {
                        alert(data.message || "Failed to create pickup");
                    }

                } catch (err) {
                    console.error("Fetch error:", err);
                }
            });

        }, 50);
    });
}