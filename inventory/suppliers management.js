// ==========================================
// KACHI POS
// suppliers.js - PART 3
// SUPPLIER MANAGEMENT
// ==========================================


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const addSupplierBtn =
    document.getElementById("addSupplierBtn");

const supplierModal =
    document.getElementById("supplierModal");

const closeSupplierModal =
    document.getElementById("closeSupplierModal");

const supplierForm =
    document.getElementById("supplierForm");

const searchSupplier =
    document.getElementById("searchSupplier");

const supplierTableBody =
    document.querySelector("#supplierTable tbody");

const totalSuppliers =
    document.getElementById("totalSuppliers");

const activeSuppliers =
    document.getElementById("activeSuppliers");

const totalPurchases =
    document.getElementById("totalPurchases");


// ==========================================
// SUPPLIER STORAGE
// ==========================================

let suppliers =
    JSON.parse(localStorage.getItem("suppliers")) || [];


// ==========================================
// EDITING SUPPLIER
// ==========================================

let editingSupplierId = null;


// ==========================================
// OPEN ADD SUPPLIER MODAL
// ==========================================

addSupplierBtn.addEventListener("click", function () {

    editingSupplierId = null;

    supplierForm.reset();

    document.querySelector(
        ".modal-content h2"
    ).textContent = "Add Supplier";

    supplierModal.classList.add("show");

});


// ==========================================
// CLOSE SUPPLIER MODAL
// ==========================================

closeSupplierModal.addEventListener(
    "click",
    function () {

        supplierModal.classList.remove("show");

    }
);


// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

supplierModal.addEventListener(
    "click",
    function (event) {

        if (event.target === supplierModal) {

            supplierModal.classList.remove("show");

        }

    }
);


// ==========================================
// GENERATE SUPPLIER CODE
// ==========================================

function generateSupplierCode() {

    if (suppliers.length === 0) {

        return "SUP001";

    }


    let highestNumber = 0;


    suppliers.forEach(supplier => {

        const code =
            supplier.supplierCode || "";


        const number =
            parseInt(
                code.replace("SUP", "")
            ) || 0;


        if (number > highestNumber) {

            highestNumber = number;

        }

    });


    const nextNumber =
        highestNumber + 1;


    return "SUP" +
        String(nextNumber).padStart(3, "0");

}


// ==========================================
// GENERATE INTERNAL ID
// ==========================================

function generateSupplierId() {

    return Date.now().toString();

}


// ==========================================
// SAVE SUPPLIER
// ==========================================

supplierForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // ==================================
        // GET FORM VALUES
        // ==================================

        const supplierName =
            document
                .getElementById("supplierName")
                .value
                .trim();


        const contactPerson =
            document
                .getElementById("contactPerson")
                .value
                .trim();


        const phone =
            document
                .getElementById("supplierPhone")
                .value
                .trim();


        const email =
            document
                .getElementById("supplierEmail")
                .value
                .trim();


        const address =
            document
                .getElementById("supplierAddress")
                .value
                .trim();


        const productsSupplied =
            document
                .getElementById("productsSupplied")
                .value
                .trim();


        // ==================================
        // VALIDATION
        // ==================================

        if (supplierName === "") {

            alert(
                "Please enter the supplier or company name."
            );

            return;

        }


        if (contactPerson === "") {

            alert(
                "Please enter the contact person's name."
            );

            return;

        }


        if (phone === "") {

            alert(
                "Please enter the supplier's phone number."
            );

            return;

        }


        // ==================================
        // EDIT SUPPLIER
        // ==================================

        if (editingSupplierId !== null) {

            const supplier =
                suppliers.find(
                    supplier =>
                        supplier.id ===
                        editingSupplierId
                );


            if (supplier) {

                supplier.supplierName =
                    supplierName;

                supplier.contactPerson =
                    contactPerson;

                supplier.phone =
                    phone;

                supplier.email =
                    email;

                supplier.address =
                    address;

                supplier.productsSupplied =
                    productsSupplied;

            }


            alert(
                "Supplier updated successfully."
            );

        }


        // ==================================
        // ADD NEW SUPPLIER
        // ==================================

        else {

            const newSupplier = {

                id:
                    generateSupplierId(),

                supplierCode:
                    generateSupplierCode(),

                supplierName:
                    supplierName,

                contactPerson:
                    contactPerson,

                phone:
                    phone,

                email:
                    email,

                address:
                    address,

                productsSupplied:
                    productsSupplied,

                dateRegistered:
                    new Date()
                        .toLocaleDateString(),

                totalPurchases:
                    0,

                status:
                    "Active"

            };


            suppliers.push(newSupplier);


            alert(
                "Supplier added successfully."
            );

        }


        // ==================================
        // SAVE DATA
        // ==================================

        localStorage.setItem(
            "suppliers",
            JSON.stringify(suppliers)
        );


        // ==================================
        // RESET FORM
        // ==================================

        supplierForm.reset();

        editingSupplierId = null;

        supplierModal.classList.remove(
            "show"
        );


        // ==================================
        // UPDATE PAGE
        // ==================================

        displaySuppliers();

        updateSupplierStatistics();

    }
);


// ==========================================
// DISPLAY SUPPLIERS
// ==========================================

function displaySuppliers(
    supplierList = suppliers
) {

    supplierTableBody.innerHTML = "";


    // ==================================
    // NO SUPPLIERS
    // ==================================

    if (supplierList.length === 0) {

        supplierTableBody.innerHTML = `

            <tr>

                <td
                    colspan="10"
                    style="
                        text-align:center;
                        padding:30px;
                    "
                >

                    No suppliers found.

                </td>

            </tr>

        `;

        return;

    }


    // ==================================
    // DISPLAY SUPPLIERS
    // ==================================

    supplierList.forEach(
        (supplier, index) => {

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>


                <td class="supplier-code">
                    ${supplier.supplierCode}
                </td>


                <td>
                    ${supplier.supplierName}
                </td>


                <td>
                    ${supplier.contactPerson}
                </td>


                <td>
                    ${supplier.phone}
                </td>


                <td>
                    ${supplier.email || "-"}
                </td>


                <td>
                    ${supplier.address || "-"}
                </td>


                <td>
                    ${supplier.productsSupplied || "-"}
                </td>


                <td>
                    ${supplier.dateRegistered}
                </td>


                <td>

                    <button
                        class="edit-btn"
                        onclick="
                            editSupplier(
                                '${supplier.id}'
                            )
                        "
                        title="Edit Supplier"
                    >

                        <i
                            class="fa-solid fa-pen"
                        ></i>

                    </button>


                    <button
                        class="delete-btn"
                        onclick="
                            deleteSupplier(
                                '${supplier.id}'
                            )
                        "
                        title="Delete Supplier"
                    >

                        <i
                            class="fa-solid fa-trash"
                        ></i>

                    </button>

                </td>

            `;


            supplierTableBody.appendChild(
                row
            );

        }
    );

}


// ==========================================
// SEARCH SUPPLIERS
// ==========================================

searchSupplier.addEventListener(
    "input",
    function () {

        const keyword =
            searchSupplier.value
                .trim()
                .toLowerCase();


        // ==================================
        // SHOW EVERYTHING
        // ==================================

        if (keyword === "") {

            displaySuppliers(
                suppliers
            );

            return;

        }


        // ==================================
        // FILTER
        // ==================================

        const filteredSuppliers =
            suppliers.filter(
                supplier => {

                    return (

                        (
                            supplier.supplierCode ||
                            ""
                        )
                            .toLowerCase()
                            .includes(keyword)

                        ||

                        (
                            supplier.supplierName ||
                            ""
                        )
                            .toLowerCase()
                            .includes(keyword)

                        ||

                        (
                            supplier.contactPerson ||
                            ""
                        )
                            .toLowerCase()
                            .includes(keyword)

                        ||

                        (
                            supplier.phone ||
                            ""
                        )
                            .toLowerCase()
                            .includes(keyword)

                        ||

                        (
                            supplier.email ||
                            ""
                        )
                            .toLowerCase()
                            .includes(keyword)

                    );

                }
            );


        displaySuppliers(
            filteredSuppliers
        );

    }
);


// ==========================================
// EDIT SUPPLIER
// ==========================================

function editSupplier(id) {

    const supplier =
        suppliers.find(
            supplier =>
                supplier.id === id
        );


    if (!supplier) {

        alert(
            "Supplier not found."
        );

        return;

    }


    editingSupplierId = id;


    // ==================================
    // LOAD VALUES INTO FORM
    // ==================================

    document.getElementById(
        "supplierName"
    ).value =
        supplier.supplierName;


    document.getElementById(
        "contactPerson"
    ).value =
        supplier.contactPerson;


    document.getElementById(
        "supplierPhone"
    ).value =
        supplier.phone;


    document.getElementById(
        "supplierEmail"
    ).value =
        supplier.email || "";


    document.getElementById(
        "supplierAddress"
    ).value =
        supplier.address || "";


    document.getElementById(
        "productsSupplied"
    ).value =
        supplier.productsSupplied || "";


    // ==================================
    // CHANGE MODAL TITLE
    // ==================================

    document.querySelector(
        ".modal-content h2"
    ).textContent =
        "Edit Supplier";


    // ==================================
    // OPEN MODAL
    // ==================================

    supplierModal.classList.add(
        "show"
    );

}


// ==========================================
// DELETE SUPPLIER
// ==========================================

function deleteSupplier(id) {

    const supplier =
        suppliers.find(
            supplier =>
                supplier.id === id
        );


    if (!supplier) {

        alert(
            "Supplier not found."
        );

        return;

    }


    const confirmDelete =
        confirm(
            `Are you sure you want to delete ${supplier.supplierName}?`
        );


    if (!confirmDelete) {

        return;

    }


    // ==================================
    // REMOVE SUPPLIER
    // ==================================

    suppliers =
        suppliers.filter(
            supplier =>
                supplier.id !== id
        );


    // ==================================
    // SAVE UPDATED LIST
    // ==================================

    localStorage.setItem(
        "suppliers",
        JSON.stringify(suppliers)
    );


    // ==================================
    // REFRESH PAGE
    // ==================================

    displaySuppliers();

    updateSupplierStatistics();


    alert(
        "Supplier deleted successfully."
    );

}


// ==========================================
// UPDATE SUPPLIER STATISTICS
// ==========================================

function updateSupplierStatistics() {

    // ==================================
    // TOTAL SUPPLIERS
    // ==================================

    totalSuppliers.textContent =
        suppliers.length;


    // ==================================
    // ACTIVE SUPPLIERS
    // ==================================

    const active =
        suppliers.filter(
            supplier =>
                supplier.status === "Active"
        ).length;


    activeSuppliers.textContent =
        active;


    // ==================================
    // TOTAL PURCHASES
    // ==================================

    const purchases =
        suppliers.reduce(
            (
                total,
                supplier
            ) => {

                return total +
                    (
                        Number(
                            supplier.totalPurchases
                        ) || 0
                    );

            },

            0
        );


    totalPurchases.textContent =
        "₦" +
        purchases.toLocaleString();

}


// ==========================================
// INITIAL PAGE LOAD
// ==========================================

displaySuppliers();

updateSupplierStatistics();


// ==========================================
// END OF suppliers.js
// ==========================================