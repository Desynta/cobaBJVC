// ========================================
// BINTANG JUNIOR VC
// MAIN JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function () {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// 2. CLOSE MENU AFTER CLICKING NAVIGATION

nav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// 3. AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 4. SCROLL ANIMATION

const revealTargets = document.querySelectorAll(
    ".values article, .program-card, .gallery-item, .contact-panel"
);

// Tambahkan class animasi
revealTargets.forEach(function (element) {

    element.classList.add("reveal");

});


// Jalankan animasi ketika elemen terlihat
const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// Pantau setiap elemen
revealTargets.forEach(function (element) {

    observer.observe(element);

});


// 5. SMOOTH SCROLL NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ========================================
// END OF SCRIPT
// BINTANG JUNIOR VOLLY CLUB
// ========================================