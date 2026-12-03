
// ==================================
// LOGIN - SHOW PASSWORD
// ==================================

let loginShowPassword = document.getElementById("showPassword");

if (loginShowPassword) {

    loginShowPassword.addEventListener("change", function() {

        let password = document.getElementById("password");

        password.type = this.checked ? "text" : "password";

    });

}


// ==================================
// REGISTRATION - SHOW PASSWORDS
// ==================================

let registerShowPassword = document.getElementById("showRegPassword");

if (registerShowPassword) {

    registerShowPassword.addEventListener("change", function() {

        let password = document.getElementById("regPassword");
        let confirmPassword = document.getElementById("confirmPassword");

        let inputType = this.checked ? "text" : "password";

        password.type = inputType;
        confirmPassword.type = inputType;

    });

}


// ==================================
// REGISTRATION - CREATE ACCOUNT
// ==================================

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET FORM VALUES
        let fullname = document.getElementById("fullname").value.trim();
        let username = document.getElementById("regUsername").value.trim();
        let email = document.getElementById("email").value.trim();
        
        // CHECK EMAIL FORMAT
        let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
}

        let password = document.getElementById("regPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        // CHECK PASSWORD LENGTH
        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        // CHECK PASSWORD MATCH
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // GET SAVED ACCOUNTS
        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        // CHECK EXISTING USERNAME OR EMAIL
        let existingAccount = accounts.find(function(account) {

            return account.username.toLowerCase() === username.toLowerCase()
                || account.email.toLowerCase() === email.toLowerCase();

        });

        if (existingAccount) {
            alert("Username or email is already registered!");
            return;
        }

        // CREATE NEW USER ACCOUNT
        let newAccount = {
            fullname: fullname,
            username: username,
            email: email,
            password: password,
            role: "user"
        };

        // SAVE ACCOUNT
        accounts.push(newAccount);

        localStorage.setItem("accounts", JSON.stringify(accounts));

        alert("Account created successfully!");

        // RETURN TO LOGIN
        window.location.href = "index.html";

    });

}


 // ==================================
 // LOGIN - AUTHENTICATION
 // ==================================

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET LOGIN INFORMATION
        let usernameOrEmail = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;

        // GET SAVED ACCOUNTS
        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        // FIND MATCHING ACCOUNT
        let loggedInUser = accounts.find(function(account) {

            return (
                (account.username.toLowerCase() === usernameOrEmail.toLowerCase()
                || account.email.toLowerCase() === usernameOrEmail.toLowerCase())
                && account.password === password
            );

        });

        // CHECK LOGIN DETAILS
        if (!loggedInUser) {

            alert("Invalid username/email or password!");
            return;

        }

        // SAVE CURRENT USER
        localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

        alert("Login successful! Welcome, " + loggedInUser.fullname + "!");

        // REDIRECT BASED ON ROLE
        if (loggedInUser.role === "admin") {

            window.location.href = "admin/dashboard.html";

        } else {

            window.location.href = "user/dashboard.html";

        }

    });

}


// FORGOT PASSWORD
const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("resetEmail").value.trim().toLowerCase();
        let newPassword = document.getElementById("newPassword").value;
        let confirmPassword = document.getElementById("confirmNewPassword").value;

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let account = accounts.find(function(user) {
            return user.email.toLowerCase() === email;
        });

        if (!account) {
            alert("Email address is not registered!");
            return;
        }

        if (newPassword.length < 8) {
            alert("Password must be at least 8 characters!");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        account.password = newPassword;

        localStorage.setItem("accounts", JSON.stringify(accounts));

        alert("Password successfully reset!");

        window.location.href = "index.html";
    });
}


// PREDEFINED ADMIN ACCOUNT
let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

let adminExists = accounts.some(function(account) {
    return account.username === "admin" && account.role === "admin";
});

if (!adminExists) {
    accounts.push({
        fullname: "ShopEase Administrator",
        username: "admin",
        email: "admin@shopease.com",
        password: "Admin123!",
        role: "admin"
    });

    localStorage.setItem("accounts", JSON.stringify(accounts));
}
