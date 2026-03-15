// Email validation
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Get form and submit button
const form = document.getElementById("myBigForm");
const submitButton = document.querySelector("button[type='submit']");

// Disable submit on page load
submitButton.disabled = true;

// Function to check if all fields are valid
function checkFormValidity() {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const studentId = parseInt(document.getElementById("studentId").value.trim());

    // Check each condition
    const isValid =
        firstName !== "" &&
        lastName !== "" &&
        validateEmail(email) &&
        password.length >= 8 &&
        !isNaN(studentId) &&
        studentId >= 10000 &&
        studentId <= 99999;

    submitButton.disabled = !isValid;
    return isValid;
}

// Input listeners for live validation
document.getElementById("firstName").addEventListener("input", checkFormValidity);
document.getElementById("lastName").addEventListener("input", checkFormValidity);
document.getElementById("email").addEventListener("input", checkFormValidity);
document.getElementById("password").addEventListener("input", () => {
    const passwordInput = document.getElementById("password");
    if (passwordInput.value.length < 8) {
        passwordInput.style.border = "2px solid red";
    } else {
        passwordInput.style.border = "2px solid green";
    }
    checkFormValidity();
});
document.getElementById("studentId").addEventListener("input", checkFormValidity);

// Email blur listener
document.getElementById("email").addEventListener("blur", () => {
    const email = document.getElementById("email").value.trim();
    if (!validateEmail(email)) {
        document.getElementById("emailError").style.display = "block";
    } else {
        document.getElementById("emailError").style.display = "none";
    }
});

// Student ID live error message
document.getElementById("studentId").addEventListener("input", () => {
    const studentId = parseInt(document.getElementById("studentId").value.trim());
    if (isNaN(studentId) || studentId < 10000 || studentId > 99999) {
        document.getElementById("studentIdError").style.display = "block";
    } else {
        document.getElementById("studentIdError").style.display = "none";
    }
});

// Form submit
form.addEventListener("submit", e => {
    e.preventDefault();

    // Show individual error messages
    if (document.getElementById("firstName").value.trim() === "") {
        document.getElementById("firstNameError").style.display = "block";
    } else {
        document.getElementById("firstNameError").style.display = "none";
    }

    if (document.getElementById("lastName").value.trim() === "") {
        document.getElementById("lastNameError").style.display = "block";
    } else {
        document.getElementById("lastNameError").style.display = "none";
    }

    if (!validateEmail(document.getElementById("email").value.trim())) {
        document.getElementById("emailError").style.display = "block";
    } else {
        document.getElementById("emailError").style.display = "none";
    }

    if (document.getElementById("password").value.trim().length < 8) {
        document.getElementById("passwordError").style.display = "block";
    } else {
        document.getElementById("passwordError").style.display = "none";
    }

    const studentId = parseInt(document.getElementById("studentId").value.trim());
    if (isNaN(studentId) || studentId < 10000 || studentId > 99999) {
        document.getElementById("studentIdError").style.display = "block";
    } else {
        document.getElementById("studentIdError").style.display = "none";
    }

    if (checkFormValidity()) {
        console.log(`Welcome, ${document.getElementById("firstName").value.trim()} ${document.getElementById("lastName").value.trim()}!`);
        form.reset();
        submitButton.disabled = true;
        document.getElementById("password").style.border = ""; // Reset password border
    }
});

// Keyboard shortcuts
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        form.reset();
        submitButton.disabled = true;
        document.getElementById("password").style.border = "";
        console.log("All fields cleared via Escape key.");
    }

    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        const activeForm = document.querySelector("form:focus-within");
        if (activeForm) {
            activeForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        }
    }
});