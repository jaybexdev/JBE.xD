
/* JBE.xD - Website JavaScript */


// Project Links

document.querySelectorAll("[data-url]").forEach(link => {

    if (link.dataset.url) {
        link.href = link.dataset.url;
    }

});


// Google Sheets Connection

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzD9YqfQqS8-vp2l6yiiUqLR3CfnmvOasf5LUQrF-IXs-nYF8KgGSGOCA0FKgwc-qNN/exec";


// Contact Form

const form = document.getElementById("enquiry");

const status = document.getElementById("status");

const submitButton = document.getElementById("submit-btn");


form.addEventListener("submit", async event => {

    event.preventDefault();


    // Check Google Script URL

    if (
        !GOOGLE_SCRIPT_URL.startsWith(
            "https://script.google.com/macros/s/"
        ) ||
        !GOOGLE_SCRIPT_URL.endsWith("/exec")
    ) {

        status.textContent =
            "The Google Sheets connection has not been configured.";

        return;

    }


    // Check hidden spam prevention field

    if (form.elements.website.value) {

        status.textContent =
            "Your enquiry could not be submitted.";

        return;

    }


    // Prevent repeated submissions

    submitButton.disabled = true;

    submitButton.textContent = "Sending...";

    status.textContent = "Sending your enquiry...";


    try {

        const formData = new FormData(form);


        // Send enquiry to Google Apps Script

        await fetch(GOOGLE_SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            body: new URLSearchParams(formData)

        });


        // The no-cors response is opaque, so this confirms
        // that the browser sent the request, not that Google
        // successfully saved it or sent the email.

        form.reset();

        status.textContent =
            "Your enquiry has been submitted. Thank you!";


    } catch (error) {

        console.error("Enquiry submission error:", error);

        status.textContent =
            "Something went wrong. Please try again.";


    } finally {

        submitButton.disabled = false;

        submitButton.textContent = "Send enquiry";

    }

});
