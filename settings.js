// ==========================================
// KACHI POS
// settings.js - PART 3
// SETTINGS MANAGEMENT
// ==========================================


// ==========================================
// SETTINGS TABS
// ==========================================

const settingsTabs =
    document.querySelectorAll(".settings-tab");

const settingsSections =
    document.querySelectorAll(".settings-section");


settingsTabs.forEach(tab => {

    tab.addEventListener("click", function () {

        const sectionId =
            this.getAttribute("data-section");


        // Remove active from all tabs

        settingsTabs.forEach(item => {

            item.classList.remove("active");

        });


        // Remove active from all sections

        settingsSections.forEach(section => {

            section.classList.remove("active");

        });


        // Activate clicked tab

        this.classList.add("active");


        // Activate matching section

        const selectedSection =
            document.getElementById(sectionId);


        if (selectedSection) {

            selectedSection.classList.add("active");

        }

    });

});


// ==========================================
// DEFAULT SETTINGS
// ==========================================

const defaultSettings = {

    // STORE

    storeName: "Kachi Ventures",

    storePhone: "",

    storeEmail: "",

    storeAddress: "",

    storeCity: "Port Harcourt",

    storeCountry: "Nigeria",

    storeDescription: "",


    // RECEIPT

    receiptPrefix: "REC",

    receiptNumber: 1001,

    showStorePhone: true,

    showStoreAddress: true,

    showCustomer: true,

    showCashier: true,

    receiptFooter:
        "Thank you for shopping with us!",


    // CURRENCY

    currency: "NGN",

    currencyPosition: "before",

    cashPayment: true,

    transferPayment: true,

    cardPayment: true,

    creditPayment: false,


    // PROFILE

    userName: "",

    username: "",

    userEmail: "",

    userPhone: ""

};


// ==========================================
// LOAD SAVED SETTINGS
// ==========================================

let settings =
    JSON.parse(
        localStorage.getItem("kachiPOSSettings")
    ) || defaultSettings;


// ==========================================
// SAVE SETTINGS
// ==========================================

function saveSettings() {

    localStorage.setItem(
        "kachiPOSSettings",
        JSON.stringify(settings)
    );

}


// ==========================================
// HELPER FUNCTION
// SET INPUT VALUE
// ==========================================

function setValue(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.value =
            value ?? "";

    }

}


// ==========================================
// HELPER FUNCTION
// SET CHECKBOX
// ==========================================

function setChecked(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.checked =
            Boolean(value);

    }

}


// ==========================================
// LOAD STORE SETTINGS
// ==========================================

function loadStoreSettings() {

    setValue(
        "storeName",
        settings.storeName
    );


    setValue(
        "storePhone",
        settings.storePhone
    );


    setValue(
        "storeEmail",
        settings.storeEmail
    );


    setValue(
        "storeAddress",
        settings.storeAddress
    );


    setValue(
        "storeCity",
        settings.storeCity
    );


    setValue(
        "storeCountry",
        settings.storeCountry
    );


    setValue(
        "storeDescription",
        settings.storeDescription
    );

}


// ==========================================
// LOAD RECEIPT SETTINGS
// ==========================================

function loadReceiptSettings() {

    setValue(
        "receiptPrefix",
        settings.receiptPrefix
    );


    setValue(
        "receiptNumber",
        settings.receiptNumber
    );


    setChecked(
        "showStorePhone",
        settings.showStorePhone
    );


    setChecked(
        "showStoreAddress",
        settings.showStoreAddress
    );


    setChecked(
        "showCustomer",
        settings.showCustomer
    );


    setChecked(
        "showCashier",
        settings.showCashier
    );


    setValue(
        "receiptFooter",
        settings.receiptFooter
    );

}


// ==========================================
// LOAD CURRENCY SETTINGS
// ==========================================

function loadCurrencySettings() {

    setValue(
        "currency",
        settings.currency
    );


    setValue(
        "currencyPosition",
        settings.currencyPosition
    );


    setChecked(
        "cashPayment",
        settings.cashPayment
    );


    setChecked(
        "transferPayment",
        settings.transferPayment
    );


    setChecked(
        "cardPayment",
        settings.cardPayment
    );


    setChecked(
        "creditPayment",
        settings.creditPayment
    );

}


// ==========================================
// LOAD PROFILE SETTINGS
// ==========================================

function loadProfileSettings() {

    setValue(
        "userName",
        settings.userName
    );


    setValue(
        "username",
        settings.username
    );


    setValue(
        "userEmail",
        settings.userEmail
    );


    setValue(
        "userPhone",
        settings.userPhone
    );

}


// ==========================================
// STORE FORM
// ==========================================

const storeForm =
    document.getElementById("storeForm");


if (storeForm) {

    storeForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            settings.storeName =
                document.getElementById(
                    "storeName"
                ).value.trim();


            settings.storePhone =
                document.getElementById(
                    "storePhone"
                ).value.trim();


            settings.storeEmail =
                document.getElementById(
                    "storeEmail"
                ).value.trim();


            settings.storeAddress =
                document.getElementById(
                    "storeAddress"
                ).value.trim();


            settings.storeCity =
                document.getElementById(
                    "storeCity"
                ).value.trim();


            settings.storeCountry =
                document.getElementById(
                    "storeCountry"
                ).value.trim();


            settings.storeDescription =
                document.getElementById(
                    "storeDescription"
                ).value.trim();


            saveSettings();


            showMessage(
                "Store information saved successfully."
            );

        }
    );

}


// ==========================================
// RECEIPT FORM
// ==========================================

const receiptForm =
    document.getElementById("receiptForm");


if (receiptForm) {

    receiptForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            settings.receiptPrefix =
                document.getElementById(
                    "receiptPrefix"
                ).value.trim();


            settings.receiptNumber =
                Number(
                    document.getElementById(
                        "receiptNumber"
                    ).value
                ) || 1001;


            settings.showStorePhone =
                document.getElementById(
                    "showStorePhone"
                ).checked;


            settings.showStoreAddress =
                document.getElementById(
                    "showStoreAddress"
                ).checked;


            settings.showCustomer =
                document.getElementById(
                    "showCustomer"
                ).checked;


            settings.showCashier =
                document.getElementById(
                    "showCashier"
                ).checked;


            settings.receiptFooter =
                document.getElementById(
                    "receiptFooter"
                ).value.trim();


            saveSettings();


            showMessage(
                "Receipt settings saved successfully."
            );

        }
    );

}


// ==========================================
// CURRENCY FORM
// ==========================================

const currencyForm =
    document.getElementById("currencyForm");


if (currencyForm) {

    currencyForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            settings.currency =
                document.getElementById(
                    "currency"
                ).value;


            settings.currencyPosition =
                document.getElementById(
                    "currencyPosition"
                ).value;


            settings.cashPayment =
                document.getElementById(
                    "cashPayment"
                ).checked;


            settings.transferPayment =
                document.getElementById(
                    "transferPayment"
                ).checked;


            settings.cardPayment =
                document.getElementById(
                    "cardPayment"
                ).checked;


            settings.creditPayment =
                document.getElementById(
                    "creditPayment"
                ).checked;


            saveSettings();


            showMessage(
                "Currency and payment settings saved successfully."
            );

        }
    );

}


// ==========================================
// PROFILE FORM
// ==========================================

const profileForm =
    document.getElementById("profileForm");


if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            settings.userName =
                document.getElementById(
                    "userName"
                ).value.trim();


            settings.username =
                document.getElementById(
                    "username"
                ).value.trim();


            settings.userEmail =
                document.getElementById(
                    "userEmail"
                ).value.trim();


            settings.userPhone =
                document.getElementById(
                    "userPhone"
                ).value.trim();


            saveSettings();


            showMessage(
                "Profile information saved successfully."
            );

        }
    );

}


// ==========================================
// SECURITY FORM
// ==========================================

const securityForm =
    document.getElementById("securityForm");


if (securityForm) {

    securityForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const currentPassword =
                document.getElementById(
                    "currentPassword"
                ).value;


            const newPassword =
                document.getElementById(
                    "newPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            // ------------------------------
            // VALIDATION
            // ------------------------------

            if (
                currentPassword === "" ||
                newPassword === "" ||
                confirmPassword === ""
            ) {

                alert(
                    "Please complete all password fields."
                );

                return;

            }


            if (newPassword.length < 6) {

                alert(
                    "New password must contain at least 6 characters."
                );

                return;

            }


            if (
                newPassword !==
                confirmPassword
            ) {

                alert(
                    "New passwords do not match."
                );

                return;

            }


            /*
             * IMPORTANT:
             *
             * Password changing should NOT
             * be handled with localStorage
             * in the final application.
             *
             * When PHP/MySQL is connected,
             * this form will send the password
             * to the PHP backend where it will
             * be securely hashed.
             */


            alert(
                "Password validation successful. PHP backend will handle the actual password change."
            );


            securityForm.reset();

        }
    );

}


// ==========================================
// SUCCESS MESSAGE
// ==========================================

function showMessage(message) {

    const oldMessage =
        document.querySelector(
            ".settings-message"
        );


    if (oldMessage) {

        oldMessage.remove();

    }


    const messageBox =
        document.createElement("div");


    messageBox.className =
        "settings-message";


    messageBox.innerHTML = `

        <i class="fa-solid fa-circle-check"></i>

        <span>${message}</span>

    `;


    document.body.appendChild(
        messageBox
    );


    setTimeout(
        function () {

            messageBox.classList.add(
                "hide"
            );


            setTimeout(
                function () {

                    messageBox.remove();

                },
                400
            );

        },
        2500
    );

}


// ==========================================
// LOAD ALL SETTINGS
// ==========================================

loadStoreSettings();

loadReceiptSettings();

loadCurrencySettings();

loadProfileSettings();


// ==========================================
// END OF SETTINGS.JS
// ==========================================