const lightbox = document.getElementById("lightbox");
const bigImg = lightbox.querySelector("img");

document.querySelectorAll(".zoomable").forEach(function (img) {
    img.addEventListener("click", function () {
        bigImg.src = img.src;
        bigImg.alt = img.alt;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
}

lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
});

const toTop = document.getElementById("to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        toTop.classList.add("show");
    } else {
        toTop.classList.remove("show");
    }
});

const navLinks = document.querySelectorAll(".win-tabs a");
const sections = document.querySelectorAll("main section");

function highlightNav() {
    let current = "";

    sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) {
            current = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
}

window.addEventListener("scroll", highlightNav);
highlightNav();
