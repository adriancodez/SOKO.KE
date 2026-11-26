
// =========================================
// SOKO.KE
// MAIN WEBSITE JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", () => {


    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {

        const navigationLinks = navigation.querySelectorAll("a");

        function closeNavigation() {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        }

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", String(isOpen));

        });

        navigationLinks.forEach((link) => {

            link.addEventListener("click", closeNavigation);

        });

        document.addEventListener("click", (event) => {

            const clickedInsideMenu = navigation.contains(event.target);
            const clickedMenuButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {
                closeNavigation();
            }

        });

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

        element.textContent = new Date().getFullYear();

    });


    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    const pageLinks = document.querySelectorAll('a[href*="#"]');

    pageLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const url = new URL(link.href, window.location.href);

            // Only handle links pointing to the current page.
            if (url.pathname !== window.location.pathname) {
                return;
            }

            if (!url.hash || url.hash === "#") {
                return;
            }

            const targetId = decodeURIComponent(url.hash.substring(1));
            const targetSection = document.getElementById(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Update the address bar without an abrupt jump.
                history.replaceState(null, "", url.hash);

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
        document.querySelector(".form-submit");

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

        const originalButtonText = applicationButton.innerHTML;

        // Display application feedback.
        function showMessage(message, type) {

            applicationMessage.textContent = message;
            applicationMessage.className = `form-message ${type}`;

        }

        // Restore the application button.
        function restoreButton() {

            applicationButton.disabled = false;
            applicationButton.innerHTML = originalButtonText;

        }

        // Listen for the actual Apps Script response.
        window.addEventListener("message", (event) => {

            if (event.source !== applicationFrame.contentWindow) {
                return;
            }

            const response = event.data;

            if (
                !response ||
                response.type !== "SOKO_APPLICATION_RESULT"
            ) {
                return;
            }

            if (!isSubmitting) {
                return;
            }

            clearTimeout(confirmationTimer);

            isSubmitting = false;

            restoreButton();

            if (response.success) {

                showMessage(
                    response.message || "Your application was submitted successfully.",
                    "success"
                );

                applicationForm.reset();

            } else {

                showMessage(
                    response.message || "Something went wrong. Please try again.",
                    "error"
                );

            }

        });


        // Handle application submission.
        applicationForm.addEventListener("submit", (event) => {

            if (isSubmitting) {

                event.preventDefault();

                return;

            }

            if (!applicationForm.checkValidity()) {
                return;
            }

            isSubmitting = true;

            applicationButton.disabled = true;

            applicationButton.textContent = "Submitting Application...";

            showMessage(
                "Please wait while we process your application.",
                "success"
            );


            // Warn the applicant if no response arrives.
            confirmationTimer = setTimeout(() => {

                isSubmitting = false;

                restoreButton();

                showMessage(
                    "We haven't received confirmation yet. Please contact SOKO.KE before trying to submit again.",
                    "error"
                );

            }, 45000);

        });

    }


    // =====================================
    // 5. GENERAL IMAGE FALLBACK
    // =====================================

    const images = document.querySelectorAll("img");

    images.forEach((image) => {

        image.addEventListener("error", () => {

            image.classList.add("image-unavailable");

        });

    });


});
