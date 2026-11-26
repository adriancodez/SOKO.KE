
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

        navigationLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", (event) => {

            const clickedInsideMenu = navigation.contains(event.target);
            const clickedMenuButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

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
        let confirmationTimer;

        const originalButtonText = applicationButton.innerHTML;


        // Display application feedback
        function showMessage(message, type) {

            applicationMessage.textContent = message;
            applicationMessage.className = `form-message ${type}`;

        }


        // Listen for the actual Apps Script response
        window.addEventListener("message", (event) => {

            // Only accept messages from our application iframe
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

            applicationButton.disabled = false;
            applicationButton.innerHTML = originalButtonText;

            if (response.success) {

                showMessage(response.message, "success");

                applicationForm.reset();

            } else {

                showMessage(response.message, "error");

            }

        });


        // Handle application submission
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


            // Warn the applicant if no response arrives
            confirmationTimer = setTimeout(() => {

                showMessage(
                    "We haven't received confirmation yet. Please contact SOKO.KE before trying to submit again.",
                    "error"
                );

            }, 45000);

        });

    }

});
