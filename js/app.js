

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

        let fullname = document.getElementById("fullname").value.trim();
        let username = document.getElementById("regUsername").value.trim();
        let email = document.getElementById("email").value.trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        let password = document.getElementById("regPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let existingAccount = accounts.find(function(account) {
            return account.username.toLowerCase() === username.toLowerCase()
                || account.email.toLowerCase() === email.toLowerCase();
        });

        if (existingAccount) {
            alert("Username or email is already registered!");
            return;
        }

        let newAccount = {
            fullname: fullname,
            username: username,
            email: email,
            password: password,
            role: "user"
        };

        accounts.push(newAccount);
        localStorage.setItem("accounts", JSON.stringify(accounts));

        alert("Account created successfully!");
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

        let usernameOrEmail = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let loggedInUser = accounts.find(function(account) {
            return (
                (account.username.toLowerCase() === usernameOrEmail.toLowerCase()
                || account.email.toLowerCase() === usernameOrEmail.toLowerCase())
                && account.password === password
            );
        });

        if (!loggedInUser) {
            alert("Invalid username/email or password!");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

        if (loggedInUser.role === "admin") {
            window.location.href = "admin/dashboard.html";
        } else {
            window.location.href = "user/dashboard.html";
        }
    });
}


// ==================================
// FORGOT PASSWORD
// ==================================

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


// ==================================
// PREDEFINED ADMIN ACCOUNT
// ==================================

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


// ==================================
// PRODUCT MANAGEMENT - VARIABLES
// ==================================

let addProductBtn = document.getElementById("addProductBtn");
let productModal = document.getElementById("productModal");
let cancelProductBtn = document.getElementById("cancelProductBtn");
let productForm = document.getElementById("productForm");
let productFormTitle = document.getElementById("productFormTitle");
let saveProductBtn = document.getElementById("saveProductBtn");
let productTableBody = document.getElementById("productTableBody");
let searchProduct = document.getElementById("searchProduct");

let editProductId = null;


// ==================================
// PRODUCT MANAGEMENT - OPEN FORM
// ==================================

if (addProductBtn && productModal) {
    addProductBtn.addEventListener("click", function() {
        productForm.reset();
        editProductId = null;

        productFormTitle.textContent = "Add New Product";
        saveProductBtn.textContent = "Save Product";

        productModal.hidden = false;
    });
}


// ==================================
// PRODUCT MANAGEMENT - CLOSE FORM
// ==================================

if (cancelProductBtn && productModal) {
    cancelProductBtn.addEventListener("click", function() {
        productModal.hidden = true;
        productForm.reset();
        editProductId = null;
    });
}



// ==================================
// PRODUCT MANAGEMENT - SAVE / UPDATE
// ==================================

if (productForm) {
    productForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let products = JSON.parse(localStorage.getItem("products")) || [];

        let productData = {
            id: editProductId !== null ? editProductId : Date.now(),
            name: document.getElementById("productName").value.trim(),
            category: document.getElementById("productCategory").value,
            price: parseFloat(document.getElementById("productPrice").value),
            stock: parseInt(document.getElementById("productStock").value),
            description: document.getElementById("productDescription").value.trim()
        };

        if (editProductId !== null) {
            let productIndex = products.findIndex(function(product) {
                return product.id === editProductId;
            });

            if (productIndex === -1) {
                alert("Product not found!");
                return;
            }

            products[productIndex] = productData;

            alert("Product updated successfully!");

        } else {
            products.push(productData);

            alert("Product saved successfully!");
        }

        localStorage.setItem("products", JSON.stringify(products));

        productForm.reset();
        productModal.hidden = true;
        editProductId = null;

        productFormTitle.textContent = "Add New Product";
        saveProductBtn.textContent = "Save Product";

        displayProducts();
    });
}




// ==================================
// PRODUCT MANAGEMENT - DISPLAY PRODUCTS
// ==================================

function displayProducts() {
    if (!productTableBody) {
        return;
    }
    
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let searchValue = searchProduct ? searchProduct.value.toLowerCase().trim() : "";
    
    products = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.id.toString().includes(searchValue);
    });
    
    productTableBody.innerHTML = "";
    
    products.forEach(function(product) {
        let row = document.createElement("tr");
        
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>₱${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>
                <button onclick="editProduct(${product.id})">Edit</button>
                <button onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        `;
        
        productTableBody.appendChild(row);
    });
}

displayProducts();

// ==================================
// PRODUCT MANAGEMENT - SEARCH PRODUCTS
// ==================================

if (searchProduct) {
    searchProduct.addEventListener("input", function() {
        displayProducts();
    });
}



// ==================================
// PRODUCT MANAGEMENT - EDIT PRODUCT
// ==================================

function editProduct(id) {
    let products = JSON.parse(localStorage.getItem("products")) || [];

    let product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        alert("Product not found!");
        return;
    }

    editProductId = id;

    document.getElementById("productName").value = product.name;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productStock").value = product.stock;
    document.getElementById("productDescription").value = product.description;

    productFormTitle.textContent = "Edit Product";
    saveProductBtn.textContent = "Update Product";

    productModal.hidden = false;
}


// ==================================
// PRODUCT MANAGEMENT - DELETE PRODUCT
// ==================================

function deleteProduct(id) {
    let confirmDelete = confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) {
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products = products.filter(function(product) {
        return product.id !== id;
    });

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product deleted successfully!");

    displayProducts();
}

// ==================================
// USER - DISPLAY PRODUCTS
// ==================================

let userProductList = document.getElementById("userProductList");
let searchUserProduct = document.getElementById("searchUserProduct");

function displayUserProducts() {

    if (!userProductList) {
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let searchValue = searchUserProduct
        ? searchUserProduct.value.toLowerCase().trim()
        : "";

    products = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue);
    });

    userProductList.innerHTML = "";

    if (products.length === 0) {
        userProductList.innerHTML = "<p>No products available.</p>";
        return;
    }

    products.forEach(function(product) {

        let stockStatus = product.stock > 0
            ? `<span class="product-stock in-stock">In Stock: ${product.stock}</span>`
            : `<span class="product-stock out-of-stock">Out of Stock</span>`;

        let productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>${product.description}</p>
            <p class="price">₱${Number(product.price).toFixed(2)}</p>
            ${stockStatus}
        `;

        userProductList.appendChild(productCard);

    });
}

displayUserProducts();

// ==================================
// USER - SEARCH PRODUCTS
// ==================================

if (searchUserProduct) {
    searchUserProduct.addEventListener("input", function() {
        displayUserProducts();
    });
}

// ==================================
// LOGOUT
// ==================================

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = window.location.pathname.includes("/user/")
        ? "../index.html"
        : "../index.html";
}