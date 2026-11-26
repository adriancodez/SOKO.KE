
// =============================================
// SOKO.KE
// MAIN WEBSITE JAVASCRIPT
// =============================================

document.addEventListener("DOMContentLoaded", () => {


    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuButton = document.querySelector(".menu-toggle");

    // Homepage uses .main-nav.
    // Product pages use .nav-links.
    const navigation = document.querySelector(
        ".main-nav, .nav-links"
    );

    if (menuButton && navigation) {

        const navigationLinks =
            navigation.querySelectorAll("a");

        function closeNavigation() {

            navigation.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        menuButton.addEventListener("click", () => {

            const isOpen =
                navigation.classList.toggle("active");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });


        // Close menu after selecting a link.
        navigationLinks.forEach((link) => {

            link.addEventListener("click", closeNavigation);

        });


        // Close menu when clicking outside.
        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedMenuButton =
                menuButton.contains(event.target);

            if (
                !clickedInsideMenu &&
                !clickedMenuButton
            ) {

                closeNavigation();

            }

        });


        // Close menu using Escape.
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                closeNavigation();

            }

        });

    }


    // =====================================
    // 2. AUTOMATIC FOOTER YEAR
    // =====================================

    const yearElements = document.querySelectorAll(
        ".current-year, #currentYear"
    );

    yearElements.forEach((element) => {

        element.textContent =
            new Date().getFullYear();

    });


    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    const pageLinks = document.querySelectorAll(
        'a[href*="#"]'
    );

    pageLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            let url;

            try {

                url = new URL(
                    link.href,
                    window.location.href
                );

            } catch (error) {

                return;

            }


            // Only handle links pointing to this page.
            if (
                url.origin !== window.location.origin ||
                url.pathname !== window.location.pathname
            ) {

                return;

            }


            if (!url.hash || url.hash === "#") {

                return;

            }


            const targetId = decodeURIComponent(
                url.hash.substring(1)
            );

            const targetSection =
                document.getElementById(targetId);


            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

                history.replaceState(
                    null,
                    "",
                    url.hash
                );

            }

        });

    });


    // =====================================
    // 4. OPPORTUNITIES APPLICATION FORM
    // =====================================

    const applicationForm =
        document.getElementById("opportunityForm") ||
        document.getElementById("applicationForm");


    const applicationFrame =
        document.getElementById("applicationResponse");


    const applicationButton =
        document.getElementById("applicationSubmit") ||
        applicationForm?.querySelector(".form-submit");


    const applicationMessage =
        document.getElementById("applicationMessage") ||
        document.getElementById("formMessage");


    if (
        applicationForm &&
        applicationFrame &&
        applicationButton &&
        applicationMessage
    ) {

        let isSubmitting = false;

        let confirmationTimer;

        const originalButtonText =
            applicationButton.innerHTML;


        // ---------------------------------
        // Display application feedback.
        // ---------------------------------

        function showMessage(message, type) {

            applicationMessage.textContent = message;

            applicationMessage.className =
                `form-message ${type}`;

        }


        // ---------------------------------
        // Restore submit button.
        // ---------------------------------

        function restoreButton() {

            applicationButton.disabled = false;

            applicationButton.innerHTML =
                originalButtonText;

        }


        // ---------------------------------
        // Listen for Google Apps Script.
        // ---------------------------------

        window.addEventListener("message", (event) => {

            const trustedGoogleOrigin =
                event.origin === "https://script.google.com" ||
                event.origin.endsWith(".googleusercontent.com");


            // Accept either the direct iframe or
            // a nested Google Apps Script iframe.
            if (
                event.source !== applicationFrame.contentWindow &&
                !trustedGoogleOrigin
            ) {

                return;

            }


            const response = event.data;


            // Check response type.
            if (
                !response ||
                response.type !== "SOKO_APPLICATION_RESULT"
            ) {

                return;

            }


            // Ignore unexpected responses.
            if (!isSubmitting) {

                return;

            }


            clearTimeout(confirmationTimer);

            isSubmitting = false;

            restoreButton();


            // Successful submission.
            if (response.success) {

                showMessage(

                    response.message ||
                    "Your application has been received successfully!",

                    "success"

                );

                applicationForm.reset();

            } else {

                // Application validation or processing error.
                showMessage(

                    response.message ||
                    "Something went wrong. Please try again.",

                    "error"

                );

            }

        });


        // ---------------------------------
        // Handle application submission.
        // ---------------------------------

        applicationForm.addEventListener("submit", (event) => {


            // Prevent duplicate submissions.
            if (isSubmitting) {

                event.preventDefault();

                return;

            }


            // Check required fields.
            if (!applicationForm.checkValidity()) {

                return;

            }


            isSubmitting = true;


            applicationButton.disabled = true;

            applicationButton.textContent =
                "Submitting Application...";


            showMessage(

                "Please wait while we process your application.",

                "success"

            );


            // ---------------------------------
            // Confirmation timeout.
            // ---------------------------------

            confirmationTimer = setTimeout(() => {

                isSubmitting = false;

                restoreButton();

                showMessage(

                    "We haven't received confirmation yet. Your application may still have been submitted. Please check with SOKO.KE before submitting again.",

                    "error"

                );

            }, 60000);

        });

    }


    // =====================================
    // 5. GENERAL IMAGE ERROR HANDLING
    // =====================================

    const images = document.querySelectorAll("img");

    images.forEach((image) => {

        image.addEventListener("error", () => {

            image.classList.add("image-unavailable");

        });

    });


});
