/* ==========================================================================
   Naprapaten – main.js
   Mobilmeny: öppnar och stänger huvudmenyn via hamburgerknappen
   ========================================================================== */

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

// Körs bara om sidan har en meny
if (navToggle && mainNav) {

    // Öppna eller stäng menyn
    function toggleMenu(open) {
        mainNav.classList.toggle("is-open", open);
        navToggle.setAttribute("aria-expanded", open);
        navToggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
        navToggle.textContent = open ? "✕" : "☰";
    }

    // Klick på hamburgerknappen
    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        toggleMenu(!isOpen);
    });

    // Escape stänger menyn och flyttar fokus tillbaka till knappen
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
            toggleMenu(false);
            navToggle.focus();
        }
    });
}