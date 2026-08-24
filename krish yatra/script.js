// ======================================================
// KRISHYATRA FRONTEND
// ======================================================


// ================= EQUIPMENT DATA =================

let equipmentData = [];


// ================= CURRENT USER =================

let currentUser = {
    name: "",
    mobile: ""
};


// ================= BOOKINGS =================

let bookings =
    JSON.parse(localStorage.getItem("krishyatraBookings")) || [];


// ================= BACKEND =================

const API_BASE_URL =
    "http://127.0.0.1:5000/api";


// ======================================================
// GET EQUIPMENT FROM BACKEND
// ======================================================

async function getEquipment() {

    try {

        const response =
            await fetch(`${API_BASE_URL}/equipment`);

        if (!response.ok) {

            throw new Error(
                "Failed to fetch equipment"
            );

        }

        const data =
            await response.json();


        // Convert backend data into frontend format

        equipmentData = data.map(item => ({

            id: item.id,

            name: item.name,

            category: item.category,

            icon: getEquipmentIcon(item.category),

            owner: item.owner,

            location: item.location,

            price: item.price_per_hour,

            rating: item.rating,

            available: item.available,

            condition: item.condition,

            description: item.description

        }));


        console.log(
            "Equipment loaded from backend:",
            equipmentData
        );


        // Display equipment

        renderEquipment();

        renderDashboardEquipment();


    }

    catch (error) {

        console.error(
            "Error loading equipment:",
            error
        );


        alert(
            "Unable to load equipment from server. Make sure Flask backend is running."
        );

    }

}


// ======================================================
// EQUIPMENT ICONS
// ======================================================

function getEquipmentIcon(category) {

    const icons = {

        "Tractor": "🚜",

        "Soil Preparation": "🌾",

        "Sowing": "🌱",

        "Harvesting": "🌾",

        "Tillage": "🚜",

        "Crop Protection": "💧"

    };


    return icons[category] || "🚜";

}


// ======================================================
// BACKEND PLACEHOLDER FUNCTIONS
// ======================================================

async function loginUser() {

    // Login API will be connected later

}


async function createBooking() {

    // Booking API will be connected later

}


async function getBookings() {

    // Bookings API will be connected later

}


async function returnEquipment() {

    // Return API will be connected later

}


async function processPayment() {

    // Payment API will be connected later

}


async function submitRating() {

    // Rating API will be connected later

}


// ======================================================
// LOGIN
// ======================================================

function sendOTP() {

    const name =
        document
            .getElementById("nameInput")
            .value
            .trim();


    const mobile =
        document
            .getElementById("mobileInput")
            .value
            .trim();


    // Validate name

    if (!name) {

        showLoginMessage(
            "Please enter your name.",
            "error"
        );

        return;

    }


    // Validate mobile number

    if (!/^[0-9]{10}$/.test(mobile)) {

        showLoginMessage(
            "Please enter a valid 10-digit mobile number.",
            "error"
        );

        return;

    }


    // Save current user

    currentUser.name = name;

    currentUser.mobile = mobile;


    // Hide login form

    document
        .getElementById("loginForm")
        .classList.add("hidden");


    // Show OTP form

    document
        .getElementById("otpForm")
        .classList.remove("hidden");


    // Show OTP message

    showLoginMessage(
        "OTP sent successfully! Use 1234 for demo.",
        "success"
    );

}


// ======================================================
// VERIFY OTP
// ======================================================

function verifyOTP() {

    const otp =
        document
            .getElementById("otpInput")
            .value
            .trim();


    // Check OTP

    if (otp === "1234") {


        // Save user

        localStorage.setItem(
            "krishyatraUser",
            JSON.stringify(currentUser)
        );


        // Hide login page

        document
            .getElementById("loginPage")
            .classList.add("hidden");


        // Show application

        document
            .getElementById("appPage")
            .classList.remove("hidden");


        // Update user information

        updateUserUI();


        // Update statistics

        updateStats();


        // Show dashboard

        showSection("dashboard");


        // Load equipment from backend

        getEquipment();

    }

    else {

        showLoginMessage(
            "Incorrect OTP. Please try again.",
            "error"
        );

    }

}


// ======================================================
// LOGIN MESSAGE
// ======================================================

function showLoginMessage(text, type) {

    const message =
        document.getElementById(
            "loginMessage"
        );


    if (!message) return;


    message.textContent =
        text;


    message.style.color =
        type === "error"
            ? "#d32f2f"
            : "#388e3c";

}


// ======================================================
// USER UI
// ======================================================

function updateUserUI() {

    const farmerName =
        document.getElementById(
            "farmerName"
        );


    const profileName =
        document.getElementById(
            "profileName"
        );


    const profileMobile =
        document.getElementById(
            "profileMobile"
        );


    const profileRentals =
        document.getElementById(
            "profileRentals"
        );


    if (farmerName) {

        farmerName.textContent =
            currentUser.name;

    }


    if (profileName) {

        profileName.textContent =
            currentUser.name;

    }


    if (profileMobile) {

        profileMobile.textContent =
            "+91 " +
            currentUser.mobile;

    }


    if (profileRentals) {

        profileRentals.textContent =
            bookings.length;

    }

}


// ======================================================
// NAVIGATION
// ======================================================

function showSection(sectionId) {

    const sections =
        document.querySelectorAll(
            ".section"
        );


    sections.forEach(section => {

        section.classList.add(
            "hidden"
        );

    });


    const selected =
        document.getElementById(
            sectionId
        );


    if (selected) {

        selected.classList.remove(
            "hidden"
        );

    }


    if (sectionId === "equipment") {

        renderEquipment();

    }


    if (sectionId === "bookings") {

        renderBookings();

    }


    if (sectionId === "payments") {

        renderPayments();

    }


    if (sectionId === "dashboard") {

        renderDashboardEquipment();

        updateStats();

    }

}


// ======================================================
// EQUIPMENT DISPLAY
// ======================================================

function createEquipmentCard(item) {

    return `

        <div class="equipment-card">

            <div class="equipment-image">
                ${item.icon}
            </div>


            <div class="equipment-info">

                <h3>
                    ${item.name}
                </h3>


                <p class="location">

                    <i class="fa-solid fa-location-dot"></i>

                    ${item.location}

                </p>


                <p>
                    Owner: ${item.owner}
                </p>


                <div class="rating">

                    ⭐ ${item.rating}

                </div>


                <p class="price">

                    ₹${item.price}/hour

                </p>


                <p class="available">

                    ● Available

                </p>


                <div class="card-buttons">


                    <button
                        class="view-btn"
                        onclick="viewEquipment(${item.id})">

                        View Details

                    </button>


                    <button
                        class="rent-btn"
                        onclick="viewEquipment(${item.id})">

                        Rent Now

                    </button>


                </div>


            </div>


        </div>

    `;

}


// ======================================================
// RENDER EQUIPMENT
// ======================================================

function renderEquipment(
    data = equipmentData
) {

    const grid =
        document.getElementById(
            "equipmentGrid"
        );


    if (!grid) return;


    if (!data.length) {

        grid.innerHTML = `
            <p>No equipment found.</p>
        `;

        return;

    }


    grid.innerHTML =
        data
            .map(createEquipmentCard)
            .join("");

}


// ======================================================
// DASHBOARD EQUIPMENT
// ======================================================

function renderDashboardEquipment() {

    const grid =
        document.getElementById(
            "dashboardEquipment"
        );


    if (!grid) return;


    grid.innerHTML =
        equipmentData
            .slice(0, 3)
            .map(createEquipmentCard)
            .join("");

}


// ======================================================
// SEARCH & FILTER
// ======================================================

function filterEquipment() {

    const search =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase();


    const category =
        document
            .getElementById(
                "categoryFilter"
            )
            .value;


    const location =
        document
            .getElementById(
                "locationFilter"
            )
            .value;


    const filtered =
        equipmentData.filter(item => {


            const matchesSearch =
                item.name
                    .toLowerCase()
                    .includes(search);


            const matchesCategory =
                category === "all"
                ||
                item.category === category;


            const matchesLocation =
                location === "all"
                ||
                item.location === location;


            return (
                matchesSearch &&
                matchesCategory &&
                matchesLocation
            );

        });


    renderEquipment(
        filtered
    );

}


// ======================================================
// EQUIPMENT DETAILS
// ======================================================

function viewEquipment(id) {

    const item =
        equipmentData.find(
            equipment =>
                equipment.id === id
        );


    if (!item) return;


    const details =
        document.getElementById(
            "equipmentDetails"
        );


    if (!details) return;


    details.innerHTML = `

        <div class="detail-icon">

            ${item.icon}

        </div>


        <h2>
            ${item.name}
        </h2>


        <p class="location">

            📍 ${item.location}

        </p>


        <p>

            Owner:
            <strong>
                ${item.owner}
            </strong>

        </p>


        <div class="rating">

            ⭐ ${item.rating}

        </div>


        <p class="detail-price">

            ₹${item.price}/hour

        </p>


        <p>

            <strong>
                Condition:
            </strong>

            ${item.condition}

        </p>


        <p style="margin-top:12px">

            ${item.description}

        </p>


        <div class="booking-form">


            <label>
                Rental Date
            </label>


            <input
                type="date"
                id="rentalDate"
                min="${getToday()}"
            >


            <label>
                Duration
            </label>


            <select
                id="rentalDuration"
                onchange="calculatePrice(${item.price})">


                <option value="1">
                    1 Hour
                </option>


                <option value="2">
                    2 Hours
                </option>


                <option value="4">
                    4 Hours
                </option>


                <option value="8">
                    8 Hours
                </option>


                <option value="24">
                    1 Day
                </option>


            </select>


            <p
                id="estimatedPrice"
                class="detail-price">

                Estimated Price:
                ₹${item.price}

            </p>


            <button
                class="primary-btn"
                onclick="confirmBooking(${item.id})">

                Confirm Rental

            </button>


        </div>

    `;


    document
        .getElementById(
            "equipmentModal"
        )
        .classList.remove(
            "hidden"
        );

}


// ======================================================
// PRICE CALCULATION
// ======================================================

function calculatePrice(
    hourlyPrice
) {

    const duration =
        Number(
            document
                .getElementById(
                    "rentalDuration"
                )
                .value
        );


    let total =
        hourlyPrice * duration;


    // 1 day = 8 working hours

    if (duration === 24) {

        total =
            hourlyPrice * 8;

    }


    document
        .getElementById(
            "estimatedPrice"
        )
        .textContent =
        `Estimated Price: ₹${total}`;

}


// ======================================================
// TODAY'S DATE
// ======================================================

function getToday() {

    const today =
        new Date();


    return today
        .toISOString()
        .split("T")[0];

}


// ======================================================
// BOOKING
// ======================================================

function confirmBooking(
    equipmentId
) {

    const item =
        equipmentData.find(
            equipment =>
                equipment.id === equipmentId
        );


    if (!item) return;


    const date =
        document
            .getElementById(
                "rentalDate"
            )
            .value;


    const duration =
        Number(
            document
                .getElementById(
                    "rentalDuration"
                )
                .value
        );


    if (!date) {

        alert(
            "Please select a rental date."
        );

        return;

    }


    let total =
        item.price * duration;


    if (duration === 24) {

        total =
            item.price * 8;

    }


    const booking = {

        id:
            "KY" +
            Date.now()
                .toString()
                .slice(-6),


        equipmentId:
            equipmentId,


        equipment:
            item.name,


        icon:
            item.icon,


        farmer:
            currentUser.name,


        date:
            date,


        duration:
            duration === 24
                ? "1 Day"
                : duration +
                  " Hour(s)",


        amount:
            total,


        status:
            "Confirmed",


        paid:
            false,


        transactionId:
            null

    };


    bookings.push(
        booking
    );


    saveBookings();


    closeModal();


    alert(
        `Booking Confirmed! 🎉

Booking ID: ${booking.id}`
    );


    updateStats();

    updateUserUI();

    showSection(
        "bookings"
    );

}


// ======================================================
// BOOKINGS DISPLAY
// ======================================================

function renderBookings() {

    const container =
        document.getElementById(
            "bookingList"
        );


    if (!container) return;


    if (!bookings.length) {

        container.innerHTML = `

            <div class="profile-card">

                <div style="font-size:50px">

                    📅

                </div>


                <h3>
                    No bookings yet
                </h3>


                <p>
                    Start by renting agricultural equipment.
                </p>


                <button
                    class="primary-btn"
                    onclick="showSection('equipment')">

                    Find Equipment

                </button>


            </div>

        `;

        return;

    }


    container.innerHTML =
        bookings
            .map(
                booking => `

                <div class="booking-card">


                    <div class="booking-left">


                        <div class="booking-icon">

                            ${booking.icon}

                        </div>


                        <div>


                            <h3>
                                ${booking.equipment}
                            </h3>


                            <p>
                                Booking ID:
                                ${booking.id}
                            </p>


                            <p>
                                📅 ${booking.date}
                            </p>


                            <p>
                                ⏱️ ${booking.duration}
                            </p>


                            <span class="status
                                ${
                                    booking.status === "Completed"
                                        ? "completed"
                                        : "confirmed"
                                }">

                                ${booking.status}

                            </span>


                        </div>


                    </div>


                    <div>


                        <h3>
                            ₹${booking.amount}
                        </h3>


                        ${
                            booking.status !== "Completed"

                                ?

                            `

                            <button
                                class="rent-btn"
                                style="
                                    padding:10px;
                                    margin-top:10px;
                                "
                                onclick="
                                    returnBooking('${booking.id}')
                                ">

                                Return Equipment

                            </button>

                            `

                                :

                            `

                            <p style="
                                color:#39843f;
                                margin-top:8px;
                            ">

                                ✓ Completed

                            </p>

                            `
                        }


                    </div>


                </div>

            `
            )
            .join("");

}


// ======================================================
// RETURN EQUIPMENT
// ======================================================

function returnBooking(id) {

    const booking =
        bookings.find(
            item =>
                item.id === id
        );


    if (!booking) return;


    const confirmReturn =
        confirm(
            `Return ${booking.equipment}?`
        );


    if (!confirmReturn) return;


    booking.status =
        "Completed";


    saveBookings();


    alert(
        "Equipment returned successfully! 🚜"
    );


    renderBookings();

    updateStats();

    updateUserUI();

    showSection(
        "payments"
    );

}


// ======================================================
// PAYMENTS
// ======================================================

function renderPayments() {

    const container =
        document.getElementById(
            "paymentContent"
        );


    if (!container) return;


    const unpaid =
        bookings.filter(
            booking =>
                !booking.paid
        );


    if (!unpaid.length) {

        container.innerHTML = `

            <div class="profile-card">

                <div style="font-size:50px">

                    💳

                </div>


                <h3>
                    No pending payments
                </h3>


                <p>
                    Your payments are up to date.
                </p>


            </div>

        `;

        return;

    }


    container.innerHTML =
        unpaid
            .map(
                booking => `

                <div class="booking-card">


                    <div class="booking-left">


                        <div class="booking-icon">

                            ${booking.icon}

                        </div>


                        <div>


                            <h3>
                                ${booking.equipment}
                            </h3>


                            <p>
                                Booking:
                                ${booking.id}
                            </p>


                            <p>
                                Amount:
                                ₹${booking.amount}
                            </p>


                        </div>


                    </div>


                    <button
                        class="rent-btn"
                        style="padding:12px 20px"
                        onclick="
                            makePayment('${booking.id}')
                        ">

                        Pay Now

                    </button>


                </div>

            `
            )
            .join("");

}


// ======================================================
// PAYMENT
// ======================================================

function makePayment(id) {

    const booking =
        bookings.find(
            item =>
                item.id === id
        );


    if (!booking) return;


    const method =
        prompt(
            "Choose payment method:\n\n" +
            "1. UPI\n" +
            "2. Card\n" +
            "3. Cash\n\n" +
            "Enter 1, 2 or 3:"
        );


    if (!method) return;


    let paymentMethod;


    if (method === "1") {

        paymentMethod =
            "UPI";

    }

    else if (method === "2") {

        paymentMethod =
            "Card";

    }

    else if (method === "3") {

        paymentMethod =
            "Cash";

    }

    else {

        alert(
            "Invalid payment method."
        );

        return;

    }


    booking.paid =
        true;


    booking.paymentMethod =
        paymentMethod;


    booking.transactionId =
        "TXN" +
        Date.now()
            .toString()
            .slice(-8);


    saveBookings();


    alert(
        `Payment Successful! 🎉

Transaction ID:
${booking.transactionId}`
    );


    showRatingPrompt();


    renderPayments();

}


// ======================================================
// RATING
// ======================================================

function showRatingPrompt() {

    const rating =
        confirm(
            "Would you like to rate your rental experience?"
        );


    if (rating) {

        showRating();

    }

}


function showRating() {

    const rating =
        prompt(
            "Rate your experience from 1 to 5:"
        );


    if (!rating) return;


    const value =
        Number(rating);


    if (
        value < 1 ||
        value > 5 ||
        isNaN(value)
    ) {

        alert(
            "Please enter a rating between 1 and 5."
        );

        return;

    }


    const review =
        prompt(
            "Write a short review:"
        );


    console.log(
        "Review:",
        review
    );


    alert(
        `Thank you for your ${value}/5 ⭐ rating!`
    );

}


// ======================================================
// STATISTICS
// ======================================================

function updateStats() {

    const active =
        bookings.filter(
            booking =>
                booking.status !== "Completed"
        ).length;


    const activeCount =
        document.getElementById(
            "activeCount"
        );


    const rentalCount =
        document.getElementById(
            "rentalCount"
        );


    const profileRentals =
        document.getElementById(
            "profileRentals"
        );


    if (activeCount) {

        activeCount.textContent =
            active;

    }


    if (rentalCount) {

        rentalCount.textContent =
            bookings.length;

    }


    if (profileRentals) {

        profileRentals.textContent =
            bookings.length;

    }

}


// ======================================================
// LOCAL STORAGE
// ======================================================

function saveBookings() {

    localStorage.setItem(
        "krishyatraBookings",
        JSON.stringify(bookings)
    );

}


// ======================================================
// MODAL
// ======================================================

function closeModal() {

    const modal =
        document.getElementById(
            "equipmentModal"
        );


    if (modal) {

        modal.classList.add(
            "hidden"
        );

    }

}


// ======================================================
// LOGOUT
// ======================================================

function logoutUser() {

    const confirmLogout =
        confirm(
            "Are you sure you want to logout?"
        );


    if (!confirmLogout) return;


    // Remove saved login

    localStorage.removeItem(
        "krishyatraUser"
    );


    // Clear current user

    currentUser = {
        name: "",
        mobile: ""
    };


    // Hide application

    document
        .getElementById(
            "appPage"
        )
        .classList.add(
            "hidden"
        );


    // Show login page

    document
        .getElementById(
            "loginPage"
        )
        .classList.remove(
            "hidden"
        );


    // Show login form

    document
        .getElementById(
            "loginForm"
        )
        .classList.remove(
            "hidden"
        );


    // Hide OTP form

    document
        .getElementById(
            "otpForm"
        )
        .classList.add(
            "hidden"
        );


    // Clear name

    document
        .getElementById(
            "nameInput"
        )
        .value = "";


    // Clear mobile

    document
        .getElementById(
            "mobileInput"
        )
        .value = "";


    // Clear OTP

    document
        .getElementById(
            "otpInput"
        )
        .value = "";


    // Clear message

    document
        .getElementById(
            "loginMessage"
        )
        .textContent = "";


    console.log(
        "User logged out successfully."
    );

}


// ======================================================
// INITIALIZATION
// ======================================================

window.addEventListener(
    "DOMContentLoaded",
    () => {


        const savedUser =
            localStorage.getItem(
                "krishyatraUser"
            );


        if (savedUser) {


            try {

                currentUser =
                    JSON.parse(
                        savedUser
                    );


                document
                    .getElementById(
                        "loginPage"
                    )
                    .classList.add(
                        "hidden"
                    );


                document
                    .getElementById(
                        "appPage"
                    )
                    .classList.remove(
                        "hidden"
                    );


                updateUserUI();

                updateStats();

                showSection(
                    "dashboard"
                );


                // Load equipment from Flask

                getEquipment();


            }

            catch (error) {

                console.error(
                    "Error reading saved user:",
                    error
                );


                localStorage.removeItem(
                    "krishyatraUser"
                );

            }

        }

    }
);