const pageLoader = document.querySelector("#page-loader");
if (pageLoader) {
    const hidePageLoader = () => pageLoader.classList.add("is-hidden");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loaderTimer = window.setTimeout(hidePageLoader, reducedMotion ? 700 : 100_000);
    pageLoader.querySelector(".loader-skip").addEventListener("click", () => {
        window.clearTimeout(loaderTimer);
        hidePageLoader();
    });
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        navigation.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
        navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 640) closeMenu();
    });
}

const filterButtons = document.querySelectorAll(".filter-button");
const marketCards = document.querySelectorAll(".market-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });

        marketCards.forEach((card) => {
            card.hidden = category !== "all" && card.dataset.category !== category;
        });
    });
});

const signupForm = document.querySelector("#signup-form");
const formMessage = document.querySelector("#form-message");

if (signupForm && formMessage) {
    signupForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!signupForm.reportValidity()) return;

        formMessage.textContent = "Thanks for your interest! This demo form needs a mailing-list service to receive signups.";
        formMessage.classList.remove("is-error");
        formMessage.classList.add("is-success");
        signupForm.reset();
    });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());