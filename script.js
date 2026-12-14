
/* ==========================================
   HASSAN ALI | PORTFOLIO
   Google Sheets Backend + Premium Animations
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. GOOGLE SHEETS BACKEND URL
    // ======================================

    const scriptURL = "https://script.google.com/macros/s/AKfycbx9nth75QcREjLdR2rFXnurm19nEITdy0mMby3SIdpGX0-yDY7fmfk1hElkbufteWIn/exec";


    // ======================================
    // 2. NAVBAR SCROLL ANIMATION
    // ======================================

    const header = document.querySelector("header");

    function updateNavbar() {

        if (header) {
            header.classList.toggle(
                "scrolled",
                window.scrollY > 30
            );
        }

    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();


    // ======================================
    // 3. PREMIUM SCROLL REVEAL ANIMATIONS
    // ======================================

    const style = document.createElement("style");

    style.textContent = `

        .reveal {
            opacity: 0;
            transform: translateY(35px);
            transition:
                opacity 0.8s ease,
                transform 0.8s ease;
        }

        .reveal.show {
            opacity: 1;
            transform: translateY(0);
        }

        .reveal-left {
            opacity: 0;
            transform: translateX(-35px);
            transition: all 0.8s ease;
        }

        .reveal-left.show {
            opacity: 1;
            transform: translateX(0);
        }

        .reveal-right {
            opacity: 0;
            transform: translateX(35px);
            transition: all 0.8s ease;
        }

        .reveal-right.show {
            opacity: 1;
            transform: translateX(0);
        }

        header {
            transition:
                background 0.3s ease,
                box-shadow 0.3s ease;
        }

        header.scrolled {
            background: rgba(17, 17, 15, 0.98);
            box-shadow: 0 5px 25px rgba(0,0,0,0.3);
        }

        .profile-img {
            animation: profileEntrance 1s ease both;
        }

        @keyframes profileEntrance {
            from {
                opacity: 0;
                transform: translateY(25px) scale(0.96);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .reveal,
            .reveal-left,
            .reveal-right,
            .profile-img {
                animation: none;
                opacity: 1;
                transform: none;
                transition: none;
            }
        }

    `;

    document.head.appendChild(style);


    // ======================================
    // 4. INTERSECTION OBSERVER
    // ======================================

    const revealElements = document.querySelectorAll(
        "#Home h1, #Home p, " +
        "#About-Me h2, #About-Me p, " +
        "#Contact-Me h2, .contact-heading, " +
        ".contact-form, .footer-content"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("show");
        });

    }


    // ======================================
    // 5. SMOOTH NAVIGATION
    // ======================================

    document.querySelectorAll('.nav-links a').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetID = this.getAttribute("href");

                const target = document.querySelector(targetID);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: reducedMotion ? "auto" : "smooth",
                        block: "start"
                    });

                }

            });

        }
    );


    // ======================================
    // 6. PROFILE IMAGE HOVER EFFECT
    // ======================================

    const profileImage = document.querySelector(".profile-img");

    if (profileImage && !reducedMotion) {

        profileImage.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-7px)";

        });

        profileImage.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    }


    // ======================================
    // 7. GOOGLE SHEETS CONTACT FORM
    // ======================================

    const contactForm = document.querySelector("#contact-form");

    const formStatus = document.querySelector("#form-status");

    if (contactForm && formStatus) {

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            // Get form values

            const name = document.querySelector("#name").value.trim();

            const email = document.querySelector("#email").value.trim();

            const message = document.querySelector("#message").value.trim();


            // Validate form

            if (!name || !email || !message) {

                formStatus.textContent =
                    "Please fill in all fields.";

                formStatus.style.color = "#ff8585";

                return;

            }

            if (!document.querySelector("#email").checkValidity()) {

                formStatus.textContent =
                    "Please enter a valid email address.";

                formStatus.style.color = "#ff8585";

                return;

            }


            // Disable button

            const originalText = submitButton.textContent;

            submitButton.disabled = true;

            submitButton.textContent = "Sending...";

            formStatus.textContent = "Sending your message...";

            formStatus.style.color = "#c6a66b";


            // Prepare form data

            const formData = new URLSearchParams();

            formData.append("name", name);

            formData.append("email", email);

            formData.append("message", message);


            // Send data to Google Sheets

            try {

                await fetch(scriptURL, {

                    method: "POST",

                    mode: "no-cors",

                    body: formData

                });

                formStatus.textContent =
                    "Thank you! Your message has been submitted. Please check the Google Sheet to confirm.";

                formStatus.style.color = "#70db91";

                contactForm.reset();

            }

            catch (error) {

                console.error("Contact Form Error:", error);

                formStatus.textContent =
                    "Unable to send your message. Please try again.";

                formStatus.style.color = "#ff8585";

            }

            finally {

                submitButton.disabled = false;

                submitButton.textContent = originalText;

            }

        });

    }


    // ======================================
    // 8. FOOTER YEAR
    // ======================================

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " Hassan Ali. All Rights Reserved.";

    }


    // ======================================
    // 9. DEVELOPER CONSOLE MESSAGE
    // ======================================

    console.log(
        "%c Hassan Ali | Portfolio ",
        "background:#c6a66b;color:#11110f;padding:10px;font-weight:bold;"
    );

    console.log("Portfolio JavaScript loaded successfully!");

});
