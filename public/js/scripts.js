window.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("mainNav");
    const vanFejlec = document.querySelector("header.masthead") !== null;

    const navFrissites = () => {
        if (!vanFejlec || window.scrollY > 0) {
            nav.classList.add("navbar-shrink");
        } else {
            nav.classList.remove("navbar-shrink");
        }
    };

    navFrissites();
    document.addEventListener("scroll", navFrissites);

    const toggler = document.querySelector(".navbar-toggler");
    document.querySelectorAll("#navbarResponsive .nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (getComputedStyle(toggler).display !== "none") {
                toggler.click();
            }
        });
    });
});
