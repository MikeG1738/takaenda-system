export function setupSignup() {

    const form = document.getElementById("signupForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        // 📥 Get values
        const full_name = document.getElementById("full_name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const zone = document.getElementById("zone").value;
        const password = document.getElementById("password").value;

        // 🧠 Validation
        if (!full_name || !email || !phone || !zone || !password) {
            alert("All fields are required");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters");
            return;
        }

        // 🚀 Send to backend
        fetch("http://localhost/takaenda-system/backend/public/index.php/auth/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                full_name,
                email,
                phone,
                zone,
                password
            })

        })
        .then(res => res.text())
        .then(text => {

            console.log("RAW RESPONSE:", text);

            const data = JSON.parse(text);

            console.log("Signup response:", data);

            if (data.status === "success") {
                alert("Signup successful 🎉");
                window.location.href = "/login";
            } else {
                alert(data.message);
            }
        })
        .catch(err => {
            console.error(err);
            alert("Something went wrong");
        });

    });
}