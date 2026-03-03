const passwordInput = document.getElementById("password");
const toggle = document.getElementById("toggle");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

// Input listener
passwordInput.addEventListener("input", function () {
    evaluatePassword(this.value);
});

// Show/Hide password
toggle.onclick = () => {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
};

// Generate password
generateBtn.onclick = () => {
    const pwd = generatePassword(12);
    passwordInput.value = pwd;
    evaluatePassword(pwd);
};

// Copy password
copyBtn.onclick = () => {
    if (!passwordInput.value) return;

    navigator.clipboard.writeText(passwordInput.value);
    copyBtn.textContent = "Copied!";

    setTimeout(() => {
        copyBtn.textContent = "Copy";
    }, 1500);
};

// Password generator
function generatePassword(length) {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

    let password = "";

    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return password;
}

// Evaluate strength
function evaluatePassword(password) {
    let score = 0;
    let suggestions = [];

    if (password.length >= 8) score++;
    else suggestions.push("Use at least 8 characters");

    if (/[A-Z]/.test(password)) score++;
    else suggestions.push("Add uppercase letters");

    if (/[a-z]/.test(password)) score++;
    else suggestions.push("Add lowercase letters");

    if (/[0-9]/.test(password)) score++;
    else suggestions.push("Include numbers");

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else suggestions.push("Add special characters");

    updateUI(score, suggestions);
}

// Update UI
function updateUI(score, suggestions) {
    const bar = document.getElementById("strength-bar");
    const text = document.getElementById("strength-text");
    const sug = document.getElementById("suggestions");

    bar.style.width = score * 20 + "%";

    if (score <= 2) {
        bar.style.background = "linear-gradient(90deg, #ff4d4d, #ff1a1a)";
        text.textContent = "Weak ❌";
        text.style.color = "#ff4d4d";
    } else if (score === 3) {
        bar.style.background = "linear-gradient(90deg, #ffaa00, #ff8800)";
        text.textContent = "Medium ⚠️";
        text.style.color = "#ffaa00";
    } else {
        bar.style.background = "linear-gradient(90deg, #22c55e, #4ade80)";
        text.textContent = "Strong ✅";
        text.style.color = "#22c55e";
    }

    sug.innerHTML = "";

    if (suggestions.length === 0) {
        let li = document.createElement("li");
        li.textContent = "Great password! ";
        sug.appendChild(li);
    } else {
        suggestions.forEach(s => {
            let li = document.createElement("li");
            li.textContent = s;
            sug.appendChild(li);
        });
    }
}