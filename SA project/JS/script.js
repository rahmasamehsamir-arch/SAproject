
// ===================================
// 1. Initialize Users
// ===================================

let users = JSON.parse(localStorage.getItem("users")) || [];


// ===================================
// 2. Demo Admin Account
// ===================================

const adminAccount = {
    name: "Admin",
    email: "admin@helwan.edu.eg",
    password: "Admin123!",
    role: "admin"
};


// ===================================
// 3. Demo Course Manager Account
// ===================================

const managerAccount = {
    name: "Course Manager",
    email: "manager@helwan.edu.eg",
    password: "Manager123!",
    role: "manager"
};


// ===================================
// 4. Add Demo Accounts
// ===================================

// Add or update Admin demo account
let adminIndex = users.findIndex(
    user => user.email.toLowerCase() === adminAccount.email.toLowerCase()
);

if (adminIndex === -1) {
    users.push(adminAccount);
} else {
    users[adminIndex] = adminAccount;
}


// Add or update Course Manager demo account
let managerIndex = users.findIndex(
    user => user.email.toLowerCase() === managerAccount.email.toLowerCase()
);

if (managerIndex === -1) {
    users.push(managerAccount);
} else {
    users[managerIndex] = managerAccount;
}


// Save users
localStorage.setItem("users", JSON.stringify(users));


// ===================================
// 5. Login System
// ===================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value;

        const error = document.getElementById("loginError");

        error.textContent = "";

        // Get latest users
        users = JSON.parse(localStorage.getItem("users")) || [];


        // Find account using email and password
        const user = users.find(function(account) {

            return account.email.toLowerCase() === email.toLowerCase()
                && account.password === password;

        });


        // Check account
        if (!user) {

            error.textContent = "Invalid email or password.";

            return;

        }


        // Save current logged-in user
        localStorage.setItem("currentUser", JSON.stringify({

            name: user.name,
            email: user.email,
            role: user.role

        }));


        // Redirect according to role

        if (user.role === "student") {

            window.location.href = "student-home.html";

        }

        else if (user.role === "admin") {

            window.location.href = "admin-dashboard.html";

        }

        else if (user.role === "manager") {

            window.location.href = "manager-manage-courses.html";

        }

        else {

            error.textContent = "Unknown account role.";

        }

    });

}


// ===================================
// 6. Create Account
// ===================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("registerEmail").value.trim();

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        const error = document.getElementById("registerError");

        error.textContent = "";


        // Password validation
        if (password.length < 8) {

            error.textContent = "Password must be at least 8 characters.";

            return;

        }


        // Confirm password
        if (password !== confirmPassword) {

            error.textContent = "Passwords do not match.";

            return;

        }


        // Get latest users
        users = JSON.parse(localStorage.getItem("users")) || [];


        // Check duplicate email
        const emailExists = users.some(function(user) {

            return user.email.toLowerCase() === email.toLowerCase();

        });

        if (emailExists) {

            error.textContent = "This email is already registered.";

            return;

        }


        // Create new Student account
        const newUser = {

            name: name,
            email: email,
            password: password,
            role: "student"

        };


        // Save account
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));


        alert("Account created successfully!");


        // Return to login
        window.location.href = "index.html";

    });

}


// ===================================
// 7. Forgot Password
// ===================================

function forgotPassword(event) {

    event.preventDefault();

    alert("Please contact the administrator to reset your password.");

}
