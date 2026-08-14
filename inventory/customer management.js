
// ==========================================
// KACHI POS
// customers.js - Part 3
// CUSTOMER MANAGEMENT
// ==========================================


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const addCustomerBtn = document.getElementById("addCustomerBtn");

const customerModal = document.getElementById("customerModal");

const closeModalBtn = document.getElementById("closeModal");

const customerForm = document.getElementById("customerForm");

const searchCustomer = document.getElementById("searchCustomer");

const customerTableBody =
    document.querySelector("#customerTable tbody");

const totalCustomers =
    document.getElementById("totalCustomers");

const activeCustomers =
    document.getElementById("activeCustomers");

const totalSpent =
    document.getElementById("totalSpent");


// ==========================================
// CUSTOMER STORAGE
// ==========================================

let customers =
    JSON.parse(localStorage.getItem("customers")) || [];


// ==========================================
// EDITING CUSTOMER
// ==========================================

let editingCustomerId = null;


// ==========================================
// OPEN ADD CUSTOMER MODAL
// ==========================================

addCustomerBtn.addEventListener("click", function () {

    editingCustomerId = null;

    customerForm.reset();

    document.querySelector(".modal-content h2").textContent =
        "Add Customer";

    customerModal.classList.add("show");

});


// ==========================================
// CLOSE MODAL
// ==========================================

closeModalBtn.addEventListener("click", function () {

    customerModal.classList.remove("show");

});


// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

customerModal.addEventListener("click", function (event) {

    if (event.target === customerModal) {

        customerModal.classList.remove("show");

    }

});


// ==========================================
// GENERATE CUSTOMER CODE
// ==========================================

function generateCustomerCode() {

    if (customers.length === 0) {

        return "CUS001";

    }

    let highestNumber = 0;

    customers.forEach(customer => {

        const code = customer.customerCode || "";

        const number =
            parseInt(code.replace("CUS", "")) || 0;

        if (number > highestNumber) {

            highestNumber = number;

        }

    });

    const nextNumber = highestNumber + 1;

    return "CUS" + String(nextNumber).padStart(3, "0");

}


// ==========================================
// GENERATE INTERNAL ID
// ==========================================

function generateCustomerId() {

    return Date.now().toString();

}


// ==========================================
// SAVE CUSTOMER
// ==========================================

customerForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // -------------------------------
    // GET FORM VALUES
    // -------------------------------

    const fullname =
        document.getElementById("fullname").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const gender =
        document.getElementById("gender").value;


    // -------------------------------
    // VALIDATION
    // -------------------------------

    if (fullname === "") {

        alert("Please enter the customer's full name.");

        return;

    }

    if (phone === "") {

        alert("Please enter the customer's phone number.");

        return;

    }


    // =================================
    // EDIT CUSTOMER
    // =================================

    if (editingCustomerId !== null) {

        const customer = customers.find(
            customer => customer.id === editingCustomerId
        );


        if (customer) {

            customer.fullname = fullname;

            customer.phone = phone;

            customer.email = email;

            customer.address = address;

            customer.gender = gender;

        }


        alert("Customer updated successfully.");

    }


    // =================================
    // ADD NEW CUSTOMER
    // =================================

    else {

        const newCustomer = {

            id: generateCustomerId(),

            customerCode: generateCustomerCode(),

            fullname: fullname,

            phone: phone,

            email: email,

            address: address,

            gender: gender,

            dateRegistered:
                new Date().toLocaleDateString(),

            totalSpent: 0,

            status: "Active"

        };


        customers.push(newCustomer);


        alert("Customer added successfully.");

    }


    // =================================
    // SAVE TO LOCAL STORAGE
    // =================================

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    // =================================
    // RESET
    // =================================

    customerForm.reset();

    editingCustomerId = null;

    customerModal.classList.remove("show");


    // =================================
    // UPDATE PAGE
    // =================================

    displayCustomers();

    updateStatistics();

});


// ==========================================
// DISPLAY CUSTOMERS
// ==========================================

function displayCustomers(customerList = customers) {

    customerTableBody.innerHTML = "";


    // -------------------------------
    // NO CUSTOMERS
    // -------------------------------

    if (customerList.length === 0) {

        customerTableBody.innerHTML = `

            <tr>

                <td colspan="9"
                    style="text-align:center; padding:30px;">

                    No customers found.

                </td>

            </tr>

        `;

        return;

    }


    // -------------------------------
    // DISPLAY CUSTOMERS
    // -------------------------------

    customerList.forEach((customer, index) => {

        const row = document.createElement("tr");


        row.innerHTML = `

            <td>${index + 1}</td>

            <td class="customer-code">
                ${customer.customerCode}
            </td>

            <td>
                ${customer.fullname}
            </td>

            <td>
                ${customer.phone}
            </td>

            <td>
                ${customer.email || "-"}
            </td>

            <td>
                ${customer.address || "-"}
            </td>

            <td>
                ${customer.gender || "-"}
            </td>

            <td>
                ${customer.dateRegistered}
            </td>

            <td>

                <button
                    class="edit-btn"
                    onclick="editCustomer('${customer.id}')"
                    title="Edit Customer">

                    <i class="fa-solid fa-pen"></i>

                </button>


                <button
                    class="delete-btn"
                    onclick="deleteCustomer('${customer.id}')"
                    title="Delete Customer">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        `;


        customerTableBody.appendChild(row);

    });

}


// ==========================================
// SEARCH CUSTOMERS
// ==========================================

searchCustomer.addEventListener("input", function () {

    const keyword =
        searchCustomer.value.trim().toLowerCase();


    if (keyword === "") {

        displayCustomers(customers);

        return;

    }


    const filteredCustomers =
        customers.filter(customer => {

            return (

                customer.customerCode
                    .toLowerCase()
                    .includes(keyword)

                ||

                customer.fullname
                    .toLowerCase()
                    .includes(keyword)

                ||

                customer.phone
                    .toLowerCase()
                    .includes(keyword)

                ||

                (customer.email || "")
                    .toLowerCase()
                    .includes(keyword)

            );

        });


    displayCustomers(filteredCustomers);

});


// ==========================================
// EDIT CUSTOMER
// ==========================================

function editCustomer(id) {

    const customer =
        customers.find(customer => customer.id === id);


    if (!customer) {

        alert("Customer not found.");

        return;

    }


    editingCustomerId = id;


    document.getElementById("fullname").value =
        customer.fullname;

    document.getElementById("phone").value =
        customer.phone;

    document.getElementById("email").value =
        customer.email || "";

    document.getElementById("address").value =
        customer.address || "";

    document.getElementById("gender").value =
        customer.gender || "";


    document.querySelector(".modal-content h2").textContent =
        "Edit Customer";


    customerModal.classList.add("show");

}


// ==========================================
// DELETE CUSTOMER
// ==========================================

function deleteCustomer(id) {

    const customer =
        customers.find(customer => customer.id === id);


    if (!customer) {

        alert("Customer not found.");

        return;

    }


    const confirmDelete =
        confirm(
            `Are you sure you want to delete ${customer.fullname}?`
        );


    if (!confirmDelete) {

        return;

    }


    customers =
        customers.filter(customer => customer.id !== id);


    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    displayCustomers();

    updateStatistics();


    alert("Customer deleted successfully.");

}


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    // -------------------------------
    // TOTAL CUSTOMERS
    // -------------------------------

    totalCustomers.textContent =
        customers.length;


    // -------------------------------
    // ACTIVE CUSTOMERS
    // -------------------------------

    const active =
        customers.filter(
            customer => customer.status === "Active"
        ).length;


    activeCustomers.textContent = active;


    // -------------------------------
    // TOTAL PURCHASES
    // -------------------------------

    const amount =
        customers.reduce(
            (sum, customer) => {

                return sum +
                    (Number(customer.totalSpent) || 0);

            },

            0
        );


    totalSpent.textContent =
        "₦" + amount.toLocaleString();

}


// ==========================================
// INITIAL PAGE LOAD
// ==========================================

displayCustomers();

updateStatistics();


// ==========================================
// END OF CUSTOMERS.JS
// ==========================================