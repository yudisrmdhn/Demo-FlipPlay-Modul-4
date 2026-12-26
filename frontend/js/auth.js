
/* ========================================
   FLIPPLAY - AUTHENTICATION
======================================== */

/* ========================================
   CHECK LOGIN STATUS
======================================== */

function isLoggedIn() {
    return Boolean(getToken());
}

/* ========================================
   UPDATE NAVBAR
======================================== */

function updateAuthNavbar() {
    const navAuth = document.getElementById("nav-auth");
    const navUser = document.getElementById("nav-user");
    const userName = document.getElementById("user-name");
    const creatorLink = document.getElementById("creator-link");

    const user = getCurrentUser();

    if (isLoggedIn() && user) {
        if (navAuth) navAuth.style.display = "none";
        if (navUser) navUser.style.display = "flex";

        if (userName) {
            userName.textContent = user.name;
        }

        if (creatorLink) {
            creatorLink.style.display =
                user.role === "creator" ? "inline-block" : "none";
        }

    } else {
        if (navAuth) navAuth.style.display = "flex";
        if (navUser) navUser.style.display = "none";
        if (creatorLink) creatorLink.style.display = "none";
    }
}

/* ========================================
   REGISTER
======================================== */

async function handleRegister(event) {
    event.preventDefault();

    const form = event.target;

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const password = form.querySelector("#password").value;
    const passwordConfirmation = form.querySelector(
        "#password_confirmation"
    ).value;

    const message = document.getElementById("auth-message");

    try {
        if (password !== passwordConfirmation) {
            throw new Error("Konfirmasi password tidak sama.");
        }

        if (password.length < 8) {
            throw new Error("Password minimal 8 karakter.");
        }

        await AuthAPI.register({
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
        });

        alert("Registrasi berhasil. Silakan login.");

        window.location.href = "login.html";

    } catch (error) {
        if (message) {
            message.innerHTML = `
                <div class="alert alert-error">
                    ${escapeHTML(error.message)}
                </div>
            `;
        }
    }
}

/* ========================================
   LOGIN
======================================== */

async function handleLogin(event) {
    event.preventDefault();

    const form = event.target;
    const email = form.querySelector("#email").value.trim();
    const password = form.querySelector("#password").value;

    const message = document.getElementById("auth-message");
    const loginButton = document.getElementById("login-button");

    function showError(text) {
        message.textContent = text;
        message.className = "alert alert-error";
    }

    // Hapus pesan sebelumnya
    message.textContent = "";
    message.className = "";

    // Validasi email kosong
    if (!email) {
        showError("Email wajib diisi.");
        form.querySelector("#email").focus();
        return;
    }

    // Validasi format email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("Format email tidak valid.");
        form.querySelector("#email").focus();
        return;
    }

    // Validasi password kosong
    if (!password) {
        showError("Password wajib diisi.");
        form.querySelector("#password").focus();
        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Memproses...";

    try {
        await AuthAPI.login({ email, password });

        // Login berhasil, langsung pindah halaman
        message.textContent = "";
        message.className = "";

        window.location.href = "index.html";

    } catch (error) {
        console.error("Login error:", error);

        if (error.status === 401) {
            showError("Email atau password salah.");
        } else if (error.status === 422) {
            showError(error.message || "Data login tidak valid.");
        } else if (error.status === 403) {
            showError("Akses ditolak.");
        } else {
            showError(error.message || "Terjadi kesalahan. Silakan coba lagi.");
        }

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
}

/* ========================================
   LOGOUT
======================================== */

async function handleLogout() {
    try {
        await AuthAPI.logout();

        alert("Berhasil logout.");

        window.location.href = "index.html";

    } catch (error) {
        clearSession();

        alert(error.message || "Sesi berhasil diakhiri.");

        window.location.href = "index.html";
    }
}

/* ========================================
   CHECK SESSION WITH BACKEND
======================================== */

async function checkAuthSession() {
    if (!getToken()) {
        updateAuthNavbar();
        return null;
    }

    try {
        const response = await AuthAPI.me();

        const user = response.data ?? response.user ?? response;

        if (user && user.id) {
            localStorage.setItem(USER_KEY, JSON.stringify(user));
        }

        updateAuthNavbar();

        return user;

    } catch (error) {
        clearSession();
        updateAuthNavbar();

        return null;
    }
}

/* ========================================
   INITIALIZE AUTH EVENTS
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const logoutButton = document.getElementById("logout-button");

    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener("submit", handleRegister);
    }

    if (logoutButton) {
        logoutButton.addEventListener("click", handleLogout);
    }

    updateAuthNavbar();
    checkAuthSession();
});
