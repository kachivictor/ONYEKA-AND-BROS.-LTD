```javascript
/* =====================================================
   KACHI POS - ADMIN JAVASCRIPT
   Product + User Management
   Image + Video Preview
===================================================== */


/* =====================================================
   STORAGE
===================================================== */

let products = JSON.parse(
    localStorage.getItem("kachi_products")
) || [];

let users = JSON.parse(
    localStorage.getItem("kachi_users")
) || [];

let activities = JSON.parse(
    localStorage.getItem("kachi_activities")
) || [];


/* =====================================================
   EDITING VARIABLES
===================================================== */

let editingProductId = null;
let editingUserId = null;

let selectedProductImage = "";
let selectedProductVideo = "";


/* =====================================================
   PAGE INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    setupNavigation();

    setupProductForm();

    setupUserForm();

    setupImageUpload();

    setupVideoUpload();

    setupSearch();

    renderProducts();

    renderUsers();

    renderActivities();

    updateStatistics();

});


/* =====================================================
   NAVIGATION
===================================================== */

function setupNavigation() {

    const navItems =
        document.querySelectorAll(".nav-item[data-page]");


    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const page =
                this.getAttribute("data-page");

            showPage(page);

        });

    });

}


function showPage(page) {

    const pages = {

        overview: "overviewPage",

        products: "productsPage",

        users: "usersPage",

        activity: "activityPage"

    };


    /* Hide all pages */

    document
        .querySelectorAll(".page-section")
        .forEach(function (section) {

            section.classList.remove("active");

        });


    /* Show selected page */

    const selectedPage =
        document.getElementById(pages[page]);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }


    /* Update navigation */

    document
        .querySelectorAll(".nav-item[data-page]")
        .forEach(function (item) {

            item.classList.remove("active");

        });


    const activeNav =
        document.querySelector(
            `.nav-item[data-page="${page}"]`
        );


    if (activeNav) {

        activeNav.classList.add("active");

    }


    /* Update header */

    const titles = {

        overview: [
            "Admin Overview",
            "Manage products, users and system activities."
        ],

        products: [
            "Product Management",
            "Add, edit and manage your products."
        ],

        users: [
            "User Management",
            "Manage staff and administrator accounts."
        ],

        activity: [
            "Activity Logs",
            "Monitor administrator activities."
        ]

    };


    if (titles[page]) {

        document.getElementById("pageTitle").textContent =
            titles[page][0];

        document.getElementById("pageSubtitle").textContent =
            titles[page][1];

    }

}


/* =====================================================
   PRODUCT MODAL
===================================================== */

function openProductModal(productId = null) {

    const modal =
        document.getElementById("productModal");

    const form =
        document.getElementById("productForm");


    editingProductId = productId;


    form.reset();


    selectedProductImage = "";

    selectedProductVideo = "";


    document.getElementById("imagePreview").innerHTML = "";

    document.getElementById("videoPreview").innerHTML = "";


    if (productId !== null) {

        const product =
            products.find(function (item) {

                return item.id === productId;

            });


        if (!product) return;


        document.getElementById("productModalTitle")
            .textContent = "Edit Product";


        document.getElementById("productCode").value =
            product.code || "";


        document.getElementById("productName").value =
            product.name || "";


        document.getElementById("productCategory").value =
            product.category || "";


        document.getElementById("productSupplier").value =
            product.supplier || "";


        document.getElementById("costPrice").value =
            product.costPrice || "";


        document.getElementById("sellingPrice").value =
            product.sellingPrice || "";


        document.getElementById("productQuantity").value =
            product.quantity || 0;


        document.getElementById("reorderLevel").value =
            product.reorderLevel || 5;


        document.getElementById("productDescription").value =
            product.description || "";


        document.getElementById("publishOnline").checked =
            product.online || false;


        document.getElementById("productAvailable").checked =
            product.available !== false;


        selectedProductImage =
            product.image || "";


        selectedProductVideo =
            product.video || "";


        /* Show existing image */

        if (product.image) {

            showImagePreview(product.image);

        }


        /* Show existing video */

        if (product.video) {

            showVideoPreview(product.video);

        }

    } else {

        document.getElementById("productModalTitle")
            .textContent = "Add New Product";


        document.getElementById("reorderLevel").value = 5;

        document.getElementById("productQuantity").value = 0;

        document.getElementById("productAvailable").checked = true;

    }


    modal.classList.add("active");

}


function closeProductModal() {

    const modal =
        document.getElementById("productModal");

    modal.classList.remove("active");

    editingProductId = null;

    selectedProductImage = "";

    selectedProductVideo = "";

}


/* =====================================================
   PRODUCT FORM
===================================================== */

function setupProductForm() {

    const form =
        document.getElementById("productForm");


    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const code =
            document.getElementById("productCode")
                .value.trim();


        const name =
            document.getElementById("productName")
                .value.trim();


        const category =
            document.getElementById("productCategory")
                .value;


        const supplier =
            document.getElementById("productSupplier")
                .value.trim();


        const costPrice =
            Number(
                document.getElementById("costPrice").value
            ) || 0;


        const sellingPrice =
            Number(
                document.getElementById("sellingPrice").value
            ) || 0;


        const quantity =
            Number(
                document.getElementById("productQuantity").value
            ) || 0;


        const reorderLevel =
            Number(
                document.getElementById("reorderLevel").value
            ) || 0;


        const description =
            document.getElementById("productDescription")
                .value.trim();


        const online =
            document.getElementById("publishOnline")
                .checked;


        const available =
            document.getElementById("productAvailable")
                .checked;


        /* Validate */

        if (!code || !name || !category) {

            alert(
                "Please fill in the required product fields."
            );

            return;

        }


        /* Check duplicate product code */

        const duplicate =
            products.some(function (product) {

                return (
                    product.code.toLowerCase() ===
                    code.toLowerCase() &&
                    product.id !== editingProductId
                );

            });


        if (duplicate) {

            alert(
                "A product with this code already exists."
            );

            return;

        }


        /* Create product */

        const productData = {

            id:
                editingProductId ||
                Date.now(),

            code: code,

            name: name,

            category: category,

            supplier: supplier,

            costPrice: costPrice,

            sellingPrice: sellingPrice,

            quantity: quantity,

            reorderLevel: reorderLevel,

            description: description,

            image: selectedProductImage,

            video: selectedProductVideo,

            online: online,

            available: available,

            createdAt:
                new Date().toLocaleString()

        };


        /* Add or edit */

        if (editingProductId !== null) {

            const index =
                products.findIndex(function (product) {

                    return product.id === editingProductId;

                });


            if (index !== -1) {

                products[index] = productData;

            }


            addActivity(
                "Product Updated",
                `${name} (${code}) was updated.`
            );

        } else {

            products.push(productData);


            addActivity(
                "Product Added",
                `${name} (${code}) was added.`
            );

        }


        saveProducts();

        renderProducts();

        updateStatistics();


        closeProductModal();


        alert(
            "Product saved successfully."
        );

    });

}


/* =====================================================
   SAVE PRODUCTS
===================================================== */

function saveProducts() {

    localStorage.setItem(
        "kachi_products",
        JSON.stringify(products)
    );

}


/* =====================================================
   RENDER PRODUCTS
===================================================== */

function renderProducts() {

    const table =
        document.getElementById("productsTable");


    if (!table) return;


    table.innerHTML = "";


    const search =
        (
            document.getElementById("productSearch")
                ?.value || ""
        ).toLowerCase();


    const category =
        document.getElementById("categoryFilter")
            ?.value || "all";


    const filtered =
        products.filter(function (product) {

            const matchesSearch =

                product.code
                    .toLowerCase()
                    .includes(search)

                ||

                product.name
                    .toLowerCase()
                    .includes(search);


            const matchesCategory =

                category === "all" ||
                product.category === category;


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    if (filtered.length === 0) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="12"
                    style="
                        text-align:center;
                        padding:40px;
                        color:#888;
                    "
                >

                    No products found.

                </td>

            </tr>

        `;

        return;

    }


    filtered.forEach(function (product, index) {


        /* Product image */

        let imageHTML;


        if (product.image) {

            imageHTML = `

                <img
                    src="${product.image}"
                    class="product-table-image"
                    alt="${escapeHTML(product.name)}"
                >

            `;

        } else {

            imageHTML = `

                <div class="no-image">

                    <i class="fa-solid fa-image"></i>

                </div>

            `;

        }


        /* Online status */

        const onlineStatus =
            product.online

                ? `<span class="status online">
                    Online
                   </span>`

                : `<span class="status offline">
                    Offline
                   </span>`;


        /* Product status */

        const status =
            product.available

                ? `<span class="status active">
                    Available
                   </span>`

                : `<span class="status inactive">
                    Unavailable
                   </span>`;


        /* Low stock */

        let stockClass = "";


        if (
            Number(product.quantity) <=
            Number(product.reorderLevel)
        ) {

            stockClass =
                `style="color:#ffb800;font-weight:600;"`;

        }


        table.innerHTML += `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>
                    ${imageHTML}
                </td>

                <td>
                    <strong>
                        ${escapeHTML(product.code)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(product.name)}
                </td>

                <td>
                    ${escapeHTML(product.category)}
                </td>

                <td>
                    ${escapeHTML(product.supplier || "-")}
                </td>

                <td>
                    ₦${formatMoney(product.costPrice)}
                </td>

                <td>
                    ₦${formatMoney(product.sellingPrice)}
                </td>

                <td ${stockClass}>
                    ${product.quantity}
                </td>

                <td>
                    ${onlineStatus}
                </td>

                <td>
                    ${status}
                </td>

                <td>

                    <button
                        class="action-btn edit"
                        onclick="openProductModal(${product.id})"
                        title="Edit"
                    >

                        <i class="fa-solid fa-pen"></i>

                    </button>


                    <button
                        class="action-btn delete"
                        onclick="deleteProduct(${product.id})"
                        title="Delete"
                    >

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}


/* =====================================================
   DELETE PRODUCT
===================================================== */

function deleteProduct(productId) {

    const product =
        products.find(function (item) {

            return item.id === productId;

        });


    if (!product) return;


    const confirmDelete =
        confirm(
            `Delete "${product.name}"?`
        );


    if (!confirmDelete) return;


    products =
        products.filter(function (item) {

            return item.id !== productId;

        });


    saveProducts();

    renderProducts();

    updateStatistics();


    addActivity(
        "Product Deleted",
        `${product.name} (${product.code}) was deleted.`
    );

}


/* =====================================================
   IMAGE UPLOAD
===================================================== */

function setupImageUpload() {

    const input =
        document.getElementById("productImage");


    input.addEventListener("change", function () {

        const file =
            this.files[0];


        if (!file) return;


        if (!file.type.startsWith("image/")) {

            alert(
                "Please select a valid image file."
            );

            this.value = "";

            return;

        }


        /* Maximum 5MB */

        if (file.size > 5 * 1024 * 1024) {

            alert(
                "Image must be smaller than 5MB."
            );

            this.value = "";

            return;

        }


        const reader =
            new FileReader();


        reader.onload = function (event) {

            selectedProductImage =
                event.target.result;


            showImagePreview(
                selectedProductImage
            );

        };


        reader.readAsDataURL(file);

    });

}


/* =====================================================
   IMAGE PREVIEW
===================================================== */

function showImagePreview(imageSource) {

    const preview =
        document.getElementById("imagePreview");


    preview.innerHTML = `

        <img
            src="${imageSource}"
            alt="Product Preview"
        >

    `;

}


/* =====================================================
   VIDEO UPLOAD
===================================================== */

function setupVideoUpload() {

    const input =
        document.getElementById("productVideo");


    input.addEventListener("change", function () {

        const file =
            this.files[0];


        if (!file) return;


        if (!file.type.startsWith("video/")) {

            alert(
                "Please select a valid video file."
            );

            this.value = "";

            return;

        }


        /* Maximum 20MB */

        if (file.size > 20 * 1024 * 1024) {

            alert(
                "Video must be smaller than 20MB."
            );

            this.value = "";

            return;

        }


        const reader =
            new FileReader();


        reader.onload = function (event) {

            selectedProductVideo =
                event.target.result;


            showVideoPreview(
                selectedProductVideo
            );

        };


        reader.readAsDataURL(file);

    });

}


/* =====================================================
   VIDEO PREVIEW
===================================================== */

function showVideoPreview(videoSource) {

    const preview =
        document.getElementById("videoPreview");


    preview.innerHTML = `

        <video
            controls
            src="${videoSource}"
        >
        </video>

    `;

}


/* =====================================================
   USER MODAL
===================================================== */

function openUserModal(userId = null) {

    const modal =
        document.getElementById("userModal");


    const form =
        document.getElementById("userForm");


    editingUserId = userId;


    form.reset();


    if (userId !== null) {

        const user =
            users.find(function (item) {

                return item.id === userId;

            });


        if (!user) return;


        document.getElementById("userModalTitle")
            .textContent = "Edit User";


        document.getElementById("userFullName").value =
            user.fullName || "";


        document.getElementById("userUsername").value =
            user.username || "";


        document.getElementById("userEmail").value =
            user.email || "";


        document.getElementById("userPhone").value =
            user.phone || "";


        document.getElementById("userRole").value =
            user.role || "Cashier";


        document.getElementById("userStatus").value =
            user.status || "Active";


        document.getElementById("userPassword").required =
            false;

    } else {

        document.getElementById("userModalTitle")
            .textContent = "Add New User";


        document.getElementById("userPassword").required =
            true;

    }


    modal.classList.add("active");

}


function closeUserModal() {

    document
        .getElementById("userModal")
        .classList.remove("active");


    editingUserId = null;

}


/* =====================================================
   USER FORM
===================================================== */

function setupUserForm() {

    const form =
        document.getElementById("userForm");


    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const fullName =
            document.getElementById("userFullName")
                .value.trim();


        const username =
            document.getElementById("userUsername")
                .value.trim();


        const email =
            document.getElementById("userEmail")
                .value.trim();


        const phone =
            document.getElementById("userPhone")
                .value.trim();


        const role =
            document.getElementById("userRole")
                .value;


        const status =
            document.getElementById("userStatus")
                .value;


        const password =
            document.getElementById("userPassword")
                .value;


        if (!fullName || !username || !email) {

            alert(
                "Please fill in the required fields."
            );

            return;

        }


        /* Check duplicate username */

        const duplicate =
            users.some(function (user) {

                return (
                    user.username.toLowerCase() ===
                    username.toLowerCase() &&
                    user.id !== editingUserId
                );

            });


        if (duplicate) {

            alert(
                "This username already exists."
            );

            return;

        }


        /* Find existing user */

        let existingUser = null;


        if (editingUserId !== null) {

            existingUser =
                users.find(function (user) {

                    return user.id === editingUserId;

                });

        }


        const userData = {

            id:
                editingUserId ||
                Date.now(),

            code:
                existingUser?.code ||
                generateUserCode(),

            fullName: fullName,

            username: username,

            email: email,

            phone: phone,

            role: role,

            status: status,

            password:
                password ||
                existingUser?.password ||
                "",

            createdAt:
                existingUser?.createdAt ||
                new Date().toLocaleString()

        };


        if (editingUserId !== null) {

            const index =
                users.findIndex(function (user) {

                    return user.id === editingUserId;

                });


            if (index !== -1) {

                users[index] = userData;

            }


            addActivity(
                "User Updated",
                `${fullName} was updated.`
            );

        } else {

            users.push(userData);


            addActivity(
                "User Added",
                `${fullName} was added as ${role}.`
            );

        }


        saveUsers();

        renderUsers();

        updateStatistics();


        closeUserModal();


        alert(
            "User saved successfully."
        );

    });

}


/* =====================================================
   GENERATE USER CODE
===================================================== */

function generateUserCode() {

    return (
        "USR" +
        String(users.length + 1)
            .padStart(4, "0")
    );

}


/* =====================================================
   SAVE USERS
===================================================== */

function saveUsers() {

    localStorage.setItem(
        "kachi_users",
        JSON.stringify(users)
    );

}


/* =====================================================
   RENDER USERS
===================================================== */

function renderUsers() {

    const table =
        document.getElementById("usersTable");


    if (!table) return;


    table.innerHTML = "";


    const search =
        (
            document.getElementById("userSearch")
                ?.value || ""
        ).toLowerCase();


    const filtered =
        users.filter(function (user) {

            return (

                user.fullName
                    .toLowerCase()
                    .includes(search)

                ||

                user.username
                    .toLowerCase()
                    .includes(search)

                ||

                user.email
                    .toLowerCase()
                    .includes(search)

                ||

                user.role
                    .toLowerCase()
                    .includes(search)

            );

        });


    if (filtered.length === 0) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    style="
                        text-align:center;
                        padding:40px;
                        color:#888;
                    "
                >

                    No users found.

                </td>

            </tr>

        `;

        return;

    }


    filtered.forEach(function (user) {

        const statusClass =
            user.status === "Active"
                ? "active"
                : "inactive";


        table.innerHTML += `

            <tr>

                <td>
                    <strong>
                        ${escapeHTML(user.code)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(user.fullName)}
                </td>

                <td>
                    ${escapeHTML(user.username)}
                </td>

                <td>
                    ${escapeHTML(user.email)}
                </td>

                <td>
                    ${escapeHTML(user.phone || "-")}
                </td>

                <td>
                    ${escapeHTML(user.role)}
                </td>

                <td>

                    <span
                        class="status ${statusClass}"
                    >

                        ${escapeHTML(user.status)}

                    </span>

                </td>

                <td>

                    <button
                        class="action-btn edit"
                        onclick="openUserModal(${user.id})"
                        title="Edit User"
                    >

                        <i class="fa-solid fa-pen"></i>

                    </button>


                    <button
                        class="action-btn delete"
                        onclick="deleteUser(${user.id})"
                        title="Delete User"
                    >

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}


/* =====================================================
   DELETE USER
===================================================== */

function deleteUser(userId) {

    const user =
        users.find(function (item) {

            return item.id === userId;

        });


    if (!user) return;


    const confirmDelete =
        confirm(
            `Delete user "${user.fullName}"?`
        );


    if (!confirmDelete) return;


    users =
        users.filter(function (item) {

            return item.id !== userId;

        });


    saveUsers();

    renderUsers();

    updateStatistics();


    addActivity(
        "User Deleted",
        `${user.fullName} was deleted.`
    );

}


/* =====================================================
   SEARCH
===================================================== */

function setupSearch() {

    const productSearch =
        document.getElementById("productSearch");


    const categoryFilter =
        document.getElementById("categoryFilter");


    const userSearch =
        document.getElementById("userSearch");


    if (productSearch) {

        productSearch.addEventListener(
            "input",
            renderProducts
        );

    }


    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            renderProducts
        );

    }


    if (userSearch) {

        userSearch.addEventListener(
            "input",
            renderUsers
        );

    }

}


/* =====================================================
   STATISTICS
===================================================== */

function updateStatistics() {

    const totalProducts =
        document.getElementById("totalProducts");


    const totalUsers =
        document.getElementById("totalUsers");


    const onlineProducts =
        document.getElementById("onlineProducts");


    const lowStock =
        document.getElementById("lowStock");


    if (totalProducts) {

        totalProducts.textContent =
            products.length;

    }


    if (totalUsers) {

        totalUsers.textContent =
            users.length;

    }


    if (onlineProducts) {

        onlineProducts.textContent =

            products.filter(function (product) {

                return product.online;

            }).length;

    }


    if (lowStock) {

        lowStock.textContent =

            products.filter(function (product) {

                return (
                    Number(product.quantity) <=
                    Number(product.reorderLevel)
                );

            }).length;

    }

}


/* =====================================================
   ACTIVITY LOG
===================================================== */

function addActivity(action, description) {

    const activity = {

        id: Date.now(),

        action: action,

        description: description,

        time: new Date().toLocaleString()

    };


    activities.unshift(activity);


    /* Keep last 100 activities */

    activities =
        activities.slice(0, 100);


    localStorage.setItem(
        "kachi_activities",
        JSON.stringify(activities)
    );


    renderActivities();

}


/* =====================================================
   RENDER ACTIVITIES
===================================================== */

function renderActivities() {

    const list =
        document.getElementById("activityList");


    const recent =
        document.getElementById("recentActivity");


    if (list) {

        list.innerHTML = "";

    }


    if (recent) {

        recent.innerHTML = "";

    }


    if (activities.length === 0) {

        if (list) {

            list.innerHTML = `

                <p class="empty-message">
                    No activities recorded yet.
                </p>

            `;

        }


        if (recent) {

            recent.innerHTML = `

                <p class="empty-message">
                    No activity recorded yet.
                </p>

            `;

        }

        return;

    }


    activities.forEach(function (activity, index) {

        const activityHTML = `

            <div class="activity-item">

                <div class="activity-icon">

                    <i class="fa-solid fa-bolt"></i>

                </div>

                <div class="activity-text">

                    <strong>
                        ${escapeHTML(activity.action)}
                    </strong>

                    <span>
                        ${escapeHTML(activity.description)}
                    </span>

                    <span>
                        ${escapeHTML(activity.time)}
                    </span>

                </div>

            </div>

        `;


        if (list) {

            list.innerHTML += activityHTML;

        }


        /* Only show first 5 on overview */

        if (
            recent &&
            index < 5
        ) {

            recent.innerHTML += activityHTML;

        }

    });

}


/* =====================================================
   CLEAR ACTIVITIES
===================================================== */

function clearActivities() {

    const confirmation =
        confirm(
            "Are you sure you want to clear all activity logs?"
        );


    if (!confirmation) return;


    activities = [];


    localStorage.setItem(
        "kachi_activities",
        JSON.stringify(activities)
    );


    renderActivities();

}


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    const confirmation =
        confirm(
            "Are you sure you want to logout?"
        );


    if (!confirmation) return;


    /*
       When PHP authentication is connected,
       this will be changed to:

       window.location.href =
           "logout.php";
    */


    window.location.href =
        "login.html";

}


/* =====================================================
   FORMAT MONEY
===================================================== */

function formatMoney(amount) {

    return Number(amount || 0)
        .toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}


/* =====================================================
   HTML SECURITY
===================================================== */

function escapeHTML(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =====================================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
===================================================== */

window.addEventListener("click", function (event) {

    const productModal =
        document.getElementById("productModal");


    const userModal =
        document.getElementById("userModal");


    if (
        event.target === productModal
    ) {

        closeProductModal();

    }


    if (
        event.target === userModal
    ) {

        closeUserModal();

    }

});
```
