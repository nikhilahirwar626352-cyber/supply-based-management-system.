async function signup(event) {
    // 1. Page refresh hone se rokein (Sabse zaroori step)
    if (event) event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // 2. Basic validation
    if (!name || !email || !password) {
        alert("All fields are required");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    try {
        // 3. Backend ko request bhejein
        const res = await fetch("http://localhost:5001/api/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Signup successful 🎉");
            window.location.href = "login.html"; // Login page par bhej dein
        } else {
            // Backend se aane wala error message dikhayein
            alert(data.msg || data.error || "Signup failed");
        }
    } catch (err) {
        console.error("Signup error:", err);
        alert("Backend server se connection nahi ho paya ❌. Check karein ki server chal raha hai.");
    }
}