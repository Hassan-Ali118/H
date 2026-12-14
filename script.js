
/* =================================
   HASSAN ALI PORTFOLIO
   GOOGLE SHEETS CONTACT FORM
================================= */

// Contact Form Elements

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

const submitButton = contactForm.querySelector("button");


// Google Apps Script Web App URL

const scriptURL = "YOUR_GOOGLE_APPS_SCRIPT_URL";


// =================================
// FORM SUBMISSION
// =================================

contactForm.addEventListener("submit", async function (event) {

    // Prevent Default Form Submission

    event.preventDefault();


    // Get Input Values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // =================================
    // FORM VALIDATION
    // =================================

    if (!name || !email || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }


    // Name Length Validation

    if (name.length > 100) {

        formStatus.textContent = "Name is too long.";

        return;

    }


    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Message Length Validation

    if (message.length > 3000) {

        formStatus.textContent = "Message is too long.";

        return;

    }


    // Check Backend URL

    if (scriptURL === "YOUR_GOOGLE_APPS_SCRIPT_URL") {

        formStatus.textContent = "Backend is not connected yet.";

        return;

    }


    // =================================
    // SENDING DATA TO GOOGLE SHEETS
    // =================================

    submitButton.disabled = true;

    submitButton.textContent = "Sending...";

    formStatus.textContent = "";


    // Prepare Form Data

    const formData = new URLSearchParams();

    formData.append("name", name);

    formData.append("email", email);

    formData.append("message", message);


    try {

        // Send Data to Google Apps Script

        await fetch(scriptURL, {

            method: "POST",

            mode: "no-cors",

            body: formData

        });


        // Display Submission Message

        formStatus.textContent =
            "Your message has been submitted!";

        // Reset Form

        contactForm.reset();


    } catch (error) {

        // Error Message

        formStatus.textContent =
            "Something went wrong. Please try again.";

        console.error("Submission Error:", error);


    } finally {

        // Restore Button

        submitButton.disabled = false;

        submitButton.textContent = "Send Message";

    }

});
