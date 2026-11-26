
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
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after selecting a link
        navigationLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", (event) => {

            const clickedInsideMenu = navigation.contains(event.target);
            const clickedMenuButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

        // Close menu with Escape key
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // 2. AUTOMATIC FOOTER YEAR
    // =====================================

    const yearElement = document.querySelector(".current-year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    const pageLinks = document.querySelectorAll('a[href^="#"]');

    pageLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 4. OPPORTUNITIES APPLICATION FORM
    // =====================================

    const applicationForm = document.getElementById("opportunityForm");

    const applicationFrame = document.getElementById("applicationResponse");

    const applicationButton = document.getElementById("applicationSubmit");

    const applicationMessage = document.getElementById("applicationMessage");


    if (
        applicationForm &&
        applicationFrame &&
        applicationButton &&
        applicationMessage
    ) {

        let isSubmitting = false;
        let submissionStarted = false;

        // Show form feedback
        const showMessage = (message, type) => {

            applicationMessage.textContent = message;

            applicationMessage.className = `form-message ${type}`;

        };


        // Handle form submission
        applicationForm.addEventListener("submit", (event) => {

            if (isSubmitting) {

                event.preventDefault();

                return;

            }

            if (!applicationForm.checkValidity()) {

                return;

            }

            isSubmitting = true;
            submissionStarted = true;

            // Disable button to prevent duplicate submissions
            applicationButton.disabled = true;

            applicationButton.innerHTML = "Submitting Application...";

            showMessage(
                "Please wait while we submit your application.",
                "success"
            );

        });


        // Listen for the Google Apps Script response
        applicationFrame.addEventListener("load", () => {

            if (!submissionStarted) {
                return;
            }

            submissionStarted = false;
            isSubmitting = false;

            applicationButton.disabled = false;

            applicationButton.innerHTML =
                'Submit Application <span>→</span>';

            /*
             * An iframe load event only confirms that a response
             * loaded. It does not prove that Google Apps Script
             * successfully saved the application.
             *
             * We therefore avoid displaying a false success message.
             */

            showMessage(
                "Your submission has been sent. If you do not receive confirmation, please contact SOKO.KE.",
                "success"
            );

            applicationForm.reset();

        });

    }

});
