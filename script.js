
/* =========================================
   BALAJI AH | PROFESSIONAL ANALYTICS PORTFOLIO
   Website Interactions
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* MOBILE NAVIGATION */

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("active")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    /* REDUCED MOTION PREFERENCE */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* SCROLL REVEAL ANIMATIONS */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-content, " +
        ".detail-card, " +
        ".skill-card, " +
        ".project-card, " +
        ".service-card, " +
        ".workflow-card, " +
        ".career-banner, " +
        ".contact-card"
    );

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(element => {

            if (
                element.getBoundingClientRect().top >
                window.innerHeight
            ) {
                element.classList.add("reveal");
                revealObserver.observe(element);
            }

        });

    }


    /* ACTIVE NAVIGATION HIGHLIGHT */

    const navigationLinks = Array.from(
        document.querySelectorAll('.nav-links a[href^="#"]')
    );

    const navigationSections = navigationLinks
        .map(link => {

            const section = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            return { link, section };

        })
        .filter(item => item.section);

    let scrollScheduled = false;

    function updateActiveNavigation() {

        const header = document.querySelector(".header");

        const offset = header
            ? header.offsetHeight + 40
            : 120;

        let current = navigationSections[0];

        navigationSections.forEach(item => {

            if (
                item.section.getBoundingClientRect().top <= offset
            ) {
                current = item;
            }

        });

        const atBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (atBottom && navigationSections.length) {
            current = navigationSections[
                navigationSections.length - 1
            ];
        }

        navigationLinks.forEach(link => {

            const isActive = current && link === current.link;

            link.classList.toggle("active", Boolean(isActive));

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

        scrollScheduled = false;

    }

    function requestNavigationUpdate() {

        if (!scrollScheduled) {

            scrollScheduled = true;

            window.requestAnimationFrame(
                updateActiveNavigation
            );

        }

    }

    window.addEventListener(
        "scroll",
        requestNavigationUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestNavigationUpdate
    );

    updateActiveNavigation();


    /* AUTOMATIC COPYRIGHT YEAR */

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* PROJECT IMAGE FALLBACK */

    const projectImages = document.querySelectorAll(
        ".project-image img"
    );

    projectImages.forEach(img => {

        function showFallback() {

            const container = img.parentElement;

            if (!container || img.hidden) return;

            img.hidden = true;
            img.style.display = "none";

            const fallback = document.createElement("div");

            fallback.textContent =
                img.alt || "Analytics Project";

            Object.assign(fallback.style, {
                display: "grid",
                placeItems: "center",
                width: "100%",
                height: "100%",
                padding: "24px",
                textAlign: "center",
                color: "#38bdf8",
                fontSize: "20px",
                fontWeight: "600"
            });

            container.appendChild(fallback);

        }

        img.addEventListener("error", showFallback, {
            once: true
        });

        if (img.complete && img.naturalWidth === 0) {
            showFallback();
        }

    });

});
