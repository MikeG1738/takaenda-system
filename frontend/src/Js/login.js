export function setupLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        console.log("Attempting login for:", email);

        try {
            const res = await fetch(
                "http://localhost/takaenda-system/backend/public/index.php/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ email, password })
                }
            );

            // 🔥 HANDLE EMPTY / BAD RESPONSE SAFELY
            const text = await res.text();

            if (!text) {
                throw new Error("Empty response from server");
            }

            let data;
            try {
                data = JSON.parse(text);
            } catch (err) {
                console.error("JSON Parse Error:", err, text);
                throw new Error("Invalid JSON response");
            }

            console.log("Server Response:", data);

            if (data.status === "success") {

                // ✅ SAVE SESSION STATE
                localStorage.setItem("user", JSON.stringify(data.user));
                localStorage.setItem("isAuthenticated", "true");

                const role = data.user.role;
                let targetPath = "/residentDashboard";

                if (role === "admin") targetPath = "/adminDashboard";
                else if (role === "driver") targetPath = "/driverDashboard";
                else if (role === "collector") targetPath = "/collectorDashboard";

                // ✅ ROUTE
                window.history.pushState({}, "", targetPath);
                window.dispatchEvent(new PopStateEvent("popstate"));

            } else {
                alert(data.message || "Login failed");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Login failed. Check server or credentials.");
        }
    });
}