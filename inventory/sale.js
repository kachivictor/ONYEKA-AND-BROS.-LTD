// ===============================================
// KACHI POS SYSTEM
// sales.js - Part 1
// ===============================================

// ----------------------------
// HTML ELEMENTS
// ----------------------------

const searchInput = document.getElementById("searchProduct");
const productResult = document.getElementById("productResult");
const quantityInput = document.getElementById("saleQty");
const addCartBtn = document.getElementById("addCartBtn");
const cartTable = document.querySelector("#cartTable tbody");

// ----------------------------
// LOAD INVENTORY
// ----------------------------

let inventory =
JSON.parse(localStorage.getItem("products")) || [];

let cart = [];

let selectedProduct = null;

// ----------------------------
// SEARCH PRODUCT
// ----------------------------

searchInput.addEventListener("keyup", function(){

    const keyword = searchInput.value
        .trim()
        .toLowerCase();

    if(keyword === ""){

        productResult.innerHTML = `
            <p>No product selected.</p>
        `;

        selectedProduct = null;

        return;

    }

    selectedProduct = inventory.find(product =>

        product.code.toLowerCase() === keyword ||

        product.name.toLowerCase().includes(keyword)

    );

    if(!selectedProduct){

        productResult.innerHTML = `
            <p style="color:#ff5555;">
                Product not found.
            </p>
        `;

        return;

    }

    productResult.innerHTML = `

        <h3>${selectedProduct.name}</h3>

        <br>

        <p>

            <strong>Code:</strong>

            ${selectedProduct.code}

        </p>

        <p>

            <strong>Category:</strong>

            ${selectedProduct.category}

        </p>

        <p>

            <strong>Price:</strong>

            ₦${selectedProduct.selling.toLocaleString()}

        </p>

        <p>

            <strong>Available Stock:</strong>

            ${selectedProduct.quantity}

        </p>

    `;

});

// ----------------------------
// ADD PRODUCT TO CART
// ----------------------------

addCartBtn.addEventListener("click", function(){

    if(selectedProduct == null){

        alert("Select a product first.");

        return;

    }

    const qty = Number(quantityInput.value);

    if(qty <= 0){

        alert("Enter a valid quantity.");

        return;

    }

    if(qty > selectedProduct.quantity){

        alert("Not enough stock available.");

        return;

    }

    const existing = cart.find(item =>

        item.id === selectedProduct.id

    );

    if(existing){

        if(existing.quantity + qty >

            selectedProduct.quantity){

            alert("Insufficient stock.");

            return;

        }

        existing.quantity += qty;

    }

    else{

        cart.push({

            id:selectedProduct.id,

            code:selectedProduct.code,

            name:selectedProduct.name,

            price:selectedProduct.selling,

            quantity:qty

        });

    }

    updateCart();

});

// ----------------------------
// DISPLAY CART
// ----------------------------

function updateCart(){

    cartTable.innerHTML = "";

    cart.forEach((item,index)=>{

        const total = item.price * item.quantity;

        cartTable.innerHTML += `

        <tr>

            <td>${item.code}</td>

            <td>${item.name}</td>

            <td>${item.quantity}</td>

            <td>₦${item.price.toLocaleString()}</td>

            <td>₦${total.toLocaleString()}</td>

            <td>

                <button
                onclick="removeItem(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

// ----------------------------
// REMOVE ITEM
// ----------------------------

function removeItem(index){

    cart.splice(index,1);

    updateCart();

}

// ===============================================
// END OF PART 1
// ===============================================


// ===============================================
// KACHI POS SYSTEM
// sales.js - Part 2
// ===============================================

// ----------------------------
// PAYMENT ELEMENTS
// ----------------------------

const subtotalElement = document.getElementById("subtotal");
const grandTotalElement = document.getElementById("grandTotal");
const discountInput = document.getElementById("discount");
const amountPaidInput = document.getElementById("amountPaid");
const changeElement = document.getElementById("change");

// ----------------------------
// CALCULATE TOTALS
// ----------------------------

function calculateTotals(){

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    subtotalElement.textContent =
        "₦" + subtotal.toLocaleString();

    let discount = Number(discountInput.value);

    if(isNaN(discount) || discount < 0){

        discount = 0;

        discountInput.value = 0;

    }

    if(discount > subtotal){

        discount = subtotal;

        discountInput.value = subtotal;

    }

    const grandTotal = subtotal - discount;

    grandTotalElement.textContent =
        "₦" + grandTotal.toLocaleString();

    calculateChange();

}

// ----------------------------
// CALCULATE CHANGE
// ----------------------------

function calculateChange(){

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    const discount = Number(discountInput.value) || 0;

    const grandTotal = subtotal - discount;

    const paid = Number(amountPaidInput.value) || 0;

    const change = paid - grandTotal;

    if(change < 0){

        changeElement.textContent = "₦0";

    }else{

        changeElement.textContent =
            "₦" + change.toLocaleString();

    }

}

// ----------------------------
// UPDATE CART
// ----------------------------

const oldUpdateCart = updateCart;

updateCart = function(){

    oldUpdateCart();

    calculateTotals();

};

// ----------------------------
// LIVE EVENTS
// ----------------------------

discountInput.addEventListener("input", function(){

    calculateTotals();

});

amountPaidInput.addEventListener("input", function(){

    calculateChange();

});

// ----------------------------
// CLEAR PAYMENT
// ----------------------------

function resetPayment(){

    discountInput.value = 0;

    amountPaidInput.value = "";

    subtotalElement.textContent = "₦0";

    grandTotalElement.textContent = "₦0";

    changeElement.textContent = "₦0";

}

// ===============================================
// END OF PART 2
// ===============================================


// ===============================================
// KACHI POS SYSTEM
// sales.js - Part 3
// ===============================================

const completeSaleBtn = document.getElementById("completeSale");
const printReceiptBtn = document.getElementById("printReceipt");
const salesHistory = document.getElementById("salesHistory");
const customerName = document.getElementById("customerName");
const paymentMethod = document.getElementById("paymentMethod");

let receiptData = null;

// ===============================================
// COMPLETE SALE
// ===============================================

completeSaleBtn.addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Cart is empty.");

        return;

    }

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    const discount = Number(discountInput.value) || 0;

    const grandTotal = subtotal - discount;

    const amountPaid = Number(amountPaidInput.value) || 0;

    if (amountPaid < grandTotal) {

        alert("Amount paid is less than the total.");

        return;

    }

    // Deduct stock
    cart.forEach(cartItem => {

        const product = inventory.find(p => p.id === cartItem.id);

        if(product){

            product.quantity -= cartItem.quantity;

        }

    });

    localStorage.setItem("products", JSON.stringify(inventory));

    // Generate Receipt Number
    const receiptNumber =
    "RCPT-" + Date.now();

    const sale = {

        receipt: receiptNumber,

        customer: customerName.value || "Walk-in Customer",

        payment: paymentMethod.value,

        subtotal: subtotal,

        discount: discount,

        total: grandTotal,

        amountPaid: amountPaid,

        change: amountPaid - grandTotal,

        date: new Date().toLocaleString(),

        items: [...cart]

    };

    receiptData = sale;

    // Save Sales History

    let sales =
    JSON.parse(localStorage.getItem("sales")) || [];

    sales.push(sale);

    localStorage.setItem("sales", JSON.stringify(sales));

    displaySalesHistory();

    alert("Sale Completed Successfully.");

    cart = [];

    updateCart();

    resetPayment();

    customerName.value = "";

    quantityInput.value = 1;

    searchInput.value = "";

    productResult.innerHTML =
    "<p>No product selected.</p>";

});

// ===============================================
// DISPLAY SALES HISTORY
// ===============================================

function displaySalesHistory(){

    const sales =
    JSON.parse(localStorage.getItem("sales")) || [];

    salesHistory.innerHTML = "";

    if(sales.length === 0){

        salesHistory.innerHTML =

        `<tr>

        <td colspan="5">

        No sales yet.

        </td>

        </tr>`;

        return;

    }

    sales.reverse().forEach(sale=>{

        salesHistory.innerHTML +=

        `

        <tr>

        <td>${sale.receipt}</td>

        <td>${sale.customer}</td>

        <td>₦${sale.total.toLocaleString()}</td>

        <td>${sale.payment}</td>

        <td>

        <span class="success">

        Completed

        </span>

        </td>

        </tr>

        `;

    });

}

displaySalesHistory();

// ===============================================
// PRINT RECEIPT
// ===============================================

printReceiptBtn.addEventListener("click", function(){

    if(receiptData == null){

        alert("No completed sale to print.");

        return;

    }

    let receiptWindow =
    window.open("", "_blank");

    let itemsHTML = "";

    receiptData.items.forEach(item=>{

        itemsHTML +=

        `
        <tr>

        <td>${item.code}</td>

        <td>${item.name}</td>

        <td>${item.quantity}</td>

        <td>₦${item.price.toLocaleString()}</td>

        </tr>

        `;

    });

    receiptWindow.document.write(`

    <html>

    <head>

    <title>Receipt</title>

    <style>

    body{

        font-family:Arial;

        padding:20px;

    }

    h2{

        text-align:center;

    }

    table{

        width:100%;

        border-collapse:collapse;

        margin-top:20px;

    }

    table,th,td{

        border:1px solid #000;

    }

    th,td{

        padding:8px;

        text-align:left;

    }

    </style>

    </head>

    <body>

    <h2>KACHI POS SYSTEM</h2>

    <hr>

    <p>

    <strong>Receipt:</strong>

    ${receiptData.receipt}

    </p>

    <p>

    <strong>Date:</strong>

    ${receiptData.date}

    </p>

    <p>

    <strong>Customer:</strong>

    ${receiptData.customer}

    </p>

    <table>

    <thead>

    <tr>

    <th>Code</th>

    <th>Product</th>

    <th>Qty</th>

    <th>Price</th>

    </tr>

    </thead>

    <tbody>

    ${itemsHTML}

    </tbody>

    </table>

    <br>

    <p>

    Subtotal:

    ₦${receiptData.subtotal.toLocaleString()}

    </p>

    <p>

    Discount:

    ₦${receiptData.discount.toLocaleString()}

    </p>

    <h3>

    Total:

    ₦${receiptData.total.toLocaleString()}

    </h3>

    <p>

    Paid:

    ₦${receiptData.amountPaid.toLocaleString()}

    </p>

    <p>

    Change:

    ₦${receiptData.change.toLocaleString()}

    </p>

    <hr>

    <h3 style="text-align:center;">

    Thank You For Shopping!

    </h3>

    </body>

    </html>

    `);

    receiptWindow.document.close();

    receiptWindow.print();

});