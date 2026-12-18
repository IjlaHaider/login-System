
function showSignup() {
    document.getElementById("loginView").hidden = true;
    document.getElementById("signupView").hidden = false;
    document.getElementById("message").innerText = "";
    document.getElementById("signupMessage").innerText = "";
    document.getElementById("name").focus();
}

function showLogin() {
    document.getElementById("signupView").hidden = true;
    document.getElementById("loginView").hidden = false;
    document.getElementById("message").innerText = "";
    document.getElementById("signupMessage").innerText = "";
    document.getElementById("loginEmail").focus();
}

document.getElementById("showSignup")?.addEventListener("click", event => {
    event.preventDefault();
    showSignup();
});

document.getElementById("showLogin")?.addEventListener("click", event => {
    event.preventDefault();
    showLogin();
});

// REGISTER
async function register() {
    const message = document.getElementById("signupMessage");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });
        const data = await response.json();
        message.innerText = data.message || "Registration failed.";
    } catch (error) {
        message.innerText = "Could not reach the server. Please try again.";
        console.error("Registration request failed:", error);
    }
}

// LOGIN
async function login() {
    const message = document.getElementById("message");
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();

        if (response.ok) {
            sessionStorage.setItem("token", data.token);
            window.location.href = "Home.html";
        } else {
            message.innerText = data.message || "Login failed.";
        }
    } catch (error) {
        message.innerText = "Could not reach the server. Please try again.";
        console.error("Login request failed:", error);
    }
}

// LOGOUT
function logout() {
    sessionStorage.removeItem("token");
    window.location.href = "index.html";
}

async function checkLogin() {

    const token = sessionStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    const response = await fetch("/api/profile", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) {
        sessionStorage.removeItem("token");
        window.location.href = "index.html";
        return;
    }

    const user = await response.json();

    document.getElementById("username").innerText =
        "Welcome " + user.name;

    document.getElementById("email").innerText =
        user.email;
}
