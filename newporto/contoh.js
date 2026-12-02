
// =========================
// BACK TO TOP BUTTON
// =========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


// =========================
// NAVBAR ACTIVE LINK
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// =========================
// CLOSE NAVBAR AFTER CLICK
// =========================

const navbarLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.getElementById("navbarNav");

navbarLinks.forEach(link => {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarCollapse
            );

            collapse.hide();

        }

    });

});
