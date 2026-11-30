




// 1. Selected Role


let selectedRole = localStorage.getItem("selectedRole") || "student";


// 2. Admin Demo Account


const adminAccount = {
    name: "Admin",
    email: "admin@helwan.edu.eg",
    password: "Admin123!",
    role: "admin"
};
const managerAccount = {
    name: "Course Manager",
    email: "manager@helwan.edu.eg",
    password: "Manager123!",
    role: "manager"
};


// 3. Initialize Users


let users = JSON.parse(localStorage.getItem("users")) || [];

// Add demo admin if it doesn't exist
if (!users.some(user => user.role === "admin")) {

    users.push(adminAccount);

    localStorage.setItem("users", JSON.stringify(users));

}
// Add demo manager if it doesn't exist

if (!users.some(user => user.role === "manager")) {

    users.push(managerAccount);

    localStorage.setItem("users", JSON.stringify(users));

}


// 4. Select User Role


function selectRole(role) {

    selectedRole = role;
console.log("Selected role:", role);
    // Save selected role
    localStorage.setItem("selectedRole", role);

    const studentBtn = document.getElementById("studentBtn");
    const adminBtn = document.getElementById("adminBtn");
    const adBtn = document.getElementById("adBtn");

    // Remove active class from all buttons
    if (studentBtn) studentBtn.classList.remove("active");
    if (adminBtn) adminBtn.classList.remove("active");
    if (adBtn) adBtn.classList.remove("active");

    // Activate selected button
    if (role === "student" && studentBtn) {

        studentBtn.classList.add("active");

    }
    else if (role === "admin" && adminBtn) {

        adminBtn.classList.add("active");

    }
    else if (role === "manager" && adBtn) {

        adBtn.classList.add("active");

    }

}



// 5. Login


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

        // Get selected role
        selectedRole = localStorage.getItem("selectedRole") || "student";

        // Find matching account
        const user = users.find(function(account) {

            return account.email.toLowerCase() === email.toLowerCase()
                && account.password === password
                && account.role === selectedRole;

        });

        // Check account
        if (!user) {

            error.textContent = "Invalid email or password.";

            return;

        }

        // Save logged-in user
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

    });

}



// 6. Create Account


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


        // Get selected role
        selectedRole = localStorage.getItem("selectedRole") || "student";


        // Create new account
        const newUser = {

            name: name,
            email: email,
            password: password,
            role: selectedRole

        };


        // Save account
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));


        alert("Account created successfully!");


        // Return to login
        window.location.href = "index.html";

    });

}




function forgotPassword(event) {

    event.preventDefault();

    alert("Please contact the administrator to reset your password.");

}




document.addEventListener("DOMContentLoaded", function() {

    if (document.getElementById("studentBtn")) {

        selectRole(selectedRole);

    }

});
