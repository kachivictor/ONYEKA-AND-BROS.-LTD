// ======================================
// KACHI POS INVENTORY SYSTEM
// inventory.js
// ======================================

const form = document.getElementById("productForm");
const tableBody = document.querySelector("#inventoryTable tbody");
const searchInput = document.getElementById("searchInput");

// Summary Cards
const totalProducts = document.getElementById("totalProducts");
const totalQuantity = document.getElementById("totalQuantity");
const lowStock = document.getElementById("lowStock");

// Load products
let products = JSON.parse(localStorage.getItem("products")) || [];

// Display products on page load
displayProducts();

// ======================================
// ADD PRODUCT
// ======================================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const product = {

        id: Date.now(),

        code: document.getElementById("productCode").value.trim().toUpperCase(),

        name: document.getElementById("productName").value.trim(),

        category: document.getElementById("category").value,

        quantity: Number(document.getElementById("quantity").value),

        cost: Number(document.getElementById("costPrice").value),

        selling: Number(document.getElementById("sellingPrice").value),

        supplier: document.getElementById("supplier").value.trim(),

        date: document.getElementById("dateReceived").value

    };

    // Prevent duplicate product codes
    const exists = products.some(p => p.code === product.code);

    if (exists) {

        alert("Product Code already exists.");

        return;

    }

    products.push(product);

    saveProducts();

    displayProducts();

    form.reset();

});

// ======================================
// SAVE PRODUCTS
// ======================================

function saveProducts() {

    localStorage.setItem("products", JSON.stringify(products));

}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    tableBody.innerHTML = "";

    let totalQty = 0;

    let lowStockCount = 0;

    products.forEach((product, index) => {

        totalQty += product.quantity;

        let status = "";

        if (product.quantity === 0) {

            status = "<span class='out'>Out of Stock</span>";

        } else if (product.quantity < 50) {

            status = "<span class='low'>Low Stock</span>";

            lowStockCount++;

        } else {

            status = "<span class='available'>Available</span>";

        }

        tableBody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${product.code}</td>

            <td>${product.name}</td>

            <td>${product.category}</td>

            <td>${product.quantity}</td>

            <td>₦${product.cost.toLocaleString()}</td>

            <td>₦${product.selling.toLocaleString()}</td>

            <td>${product.supplier}</td>

            <td>${product.date}</td>

            <td>${status}</td>

            <td>

                <button class="edit"
                onclick="editProduct(${product.id})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button class="delete"
                onclick="deleteProduct(${product.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

    totalProducts.textContent = products.length;

    totalQuantity.textContent = totalQty;

    lowStock.textContent = lowStockCount;

}

// ======================================
// DELETE PRODUCT
// ======================================

function deleteProduct(id) {

    if (!confirm("Delete this product?")) return;

    products = products.filter(product => product.id !== id);

    saveProducts();

    displayProducts();

}

// ======================================
// EDIT PRODUCT
// ======================================

function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("productCode").value = product.code;

    document.getElementById("productName").value = product.name;

    document.getElementById("category").value = product.category;

    document.getElementById("quantity").value = product.quantity;

    document.getElementById("costPrice").value = product.cost;

    document.getElementById("sellingPrice").value = product.selling;

    document.getElementById("supplier").value = product.supplier;

    document.getElementById("dateReceived").value = product.date;

    products = products.filter(p => p.id !== id);

    saveProducts();

    displayProducts();

}

// ======================================
// SEARCH
// ======================================

searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(row => {

        const code = row.cells[1].textContent.toLowerCase();

        const name = row.cells[2].textContent.toLowerCase();

        const category = row.cells[3].textContent.toLowerCase();

        row.style.display =

            code.includes(value) ||

            name.includes(value) ||

            category.includes(value)

            ? ""

            : "none";

    });

});

// ======================================
// REFRESH BUTTON
// ======================================

const refreshBtn = document.getElementById("refreshBtn");

refreshBtn.addEventListener("click", function () {

    displayProducts();

});

// ======================================
// END OF FILE
// ======================================