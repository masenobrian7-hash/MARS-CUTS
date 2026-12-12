/* =====================================
   MAR'S CUTS BARBERSHOP
   JAVASCRIPT
===================================== */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// 2. LIGHT AND DARK MODE

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    // Restore previously selected theme
    const savedTheme = localStorage.getItem("marsCutsTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    updateThemeButton();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const currentTheme =
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

        localStorage.setItem("marsCutsTheme", currentTheme);

        updateThemeButton();

    });

}


function updateThemeButton() {

    if (!themeToggle) return;

    const isLight =
        document.body.classList.contains("light-theme");

    themeToggle.textContent =
        isLight ? "Dark Mode" : "Light Mode";

}


// 3. BOOKING DATE VALIDATION

const dateInput = document.getElementById("date");

if (dateInput) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;

}


// 4. BOOKING FORM VALIDATION

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("date").value;

        const time =
            document.getElementById("time").value;

        // Error elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const phoneError = document.getElementById("phoneError");
        const serviceError = document.getElementById("serviceError");
        const dateError = document.getElementById("dateError");
        const timeError = document.getElementById("timeError");

        const formMessage =
            document.getElementById("formMessage");

        // Clear previous errors
        const errorElements = [
            nameError,
            emailError,
            phoneError,
            serviceError,
            dateError,
            timeError
        ];

        errorElements.forEach(function (element) {
            element.textContent = "";
        });

        document.querySelectorAll(".form-group input, .form-group select")
            .forEach(function (field) {
                field.classList.remove("field-error");
                field.removeAttribute("aria-invalid");
            });

        formMessage.textContent = "";
        formMessage.className = "form-message";

        let isValid = true;


        // Validate name
        if (fullName.length < 2) {

            nameError.textContent =
                "Please enter your full name.";

            markInvalid("fullName");

            isValid = false;

        }


        // Validate email
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email address.";

            markInvalid("email");

            isValid = false;

        }


        // Validate phone
        const phoneDigits = phone.replace(/\D/g, "");

        if (phoneDigits.length < 9 || phoneDigits.length > 15) {

            phoneError.textContent =
                "Please enter a valid phone number.";

            markInvalid("phone");

            isValid = false;

        }


        // Validate service
        if (!service) {

            serviceError.textContent =
                "Please select a service.";

            markInvalid("service");

            isValid = false;

        }


        // Validate date
        const selectedDate = new Date(date + "T00:00:00");

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (!date || selectedDate < today) {

            dateError.textContent =
                "Please choose today or a future date.";

            markInvalid("date");

            isValid = false;

        }


        // Validate time
        if (!time) {

            timeError.textContent =
                "Please select your preferred time.";

            markInvalid("time");

            isValid = false;

        }


        // Show errors or success
        if (!isValid) {

            formMessage.textContent =
                "Please correct the highlighted fields.";

            formMessage.classList.add("error");

            const firstInvalid =
                bookingForm.querySelector(".field-error");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }


        // Successful front-end validation
        formMessage.textContent =
            "Your booking request has been received successfully! " +
            "Please contact the barbershop to confirm your appointment.";

        formMessage.classList.add("success");

        bookingForm.reset();

    });

}


// 5. FUNCTION TO HIGHLIGHT INVALID FIELDS

function markInvalid(fieldId) {

    const field = document.getElementById(fieldId);

    if (field) {

        field.classList.add("field-error");

        field.setAttribute("aria-invalid", "true");

    }

}