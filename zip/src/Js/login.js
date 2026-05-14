export function setupLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Visual feedback for the user
        console.log("Attempting login for:", email);

        fetch("http://localhost/takaenda-system/backend/public/index.php/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ email, password })
        })
        .then(res => {
            if (!res.ok) throw new Error("Network response was not ok");
            return res.json();
        })
        .then(data => {
            console.log("Server Response:", data);

            if (data.status === "success") {
                // 1. ✅ PERSISTENCE: Save user info so the Router can see it
                localStorage.setItem("user", JSON.stringify(data.user));
                localStorage.setItem("isAuthenticated", "true");

                const role = data.user.role; 
                let targetPath = "/residentDashboard"; // Default

                // 2. Logic for routing
                if (role === "admin") targetPath = "/adminDashboard";
                else if (role === "driver") targetPath = "/driverDashboard";
                else if (role === "collector") targetPath = "/collectorDashboard";

                // 3. Update URL and trigger the router
                window.history.pushState({}, "", targetPath);
                window.dispatchEvent(new PopStateEvent("popstate"));

            } else {
                alert(data.message || "Login failed");
            }
        })
        .catch(error => {
            console.error("Login Error:", error);
            alert("Could not connect to server. Check if your backend is running.");
        });
    });
}