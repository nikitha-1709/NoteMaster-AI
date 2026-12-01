 // =======================================
// NOTEMASTER AI — LANDING PAGE INTERACTIONS
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Mobile menu
    const menuButton = document.getElementById("mobileMenuBtn");
    const navbar = document.querySelector(".navbar");

    if (menuButton && navbar) {
        menuButton.addEventListener("click", function () {

            let mobileMenu = document.querySelector(".mobile-menu");

            if (!mobileMenu) {
                mobileMenu = document.createElement("div");
                mobileMenu.className = "mobile-menu";

                mobileMenu.innerHTML = `
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How it works</a>
                    <a href="#about">About</a>
                    <a href="/static/login.html">Log in</a>
                    <a href="/static/register.html">Get started</a>
                `;

                navbar.insertAdjacentElement("afterend", mobileMenu);
            }

            mobileMenu.classList.toggle("show");

            menuButton.textContent =
                mobileMenu.classList.contains("show") ? "✕" : "☰";
        });
    }

    // Close mobile menu after selecting a link
    document.addEventListener("click", function (event) {

        if (event.target.closest(".mobile-menu a")) {
            const mobileMenu = document.querySelector(".mobile-menu");

            if (mobileMenu) {
                mobileMenu.classList.remove("show");
            }

            if (menuButton) {
                menuButton.textContent = "☰";
            }
        }
    });

    // Smooth scrolling for section links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    console.log("NoteMaster AI landing page initialized successfully.");

});