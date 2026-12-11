const lightbox = document.getElementById("lightbox");
const bigImg = document.createElement("img");
lightbox.appendChild(bigImg);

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
const sections = document.querySelectorAll("#info-view section");
const infoView = document.getElementById("info-view");
const guestView = document.getElementById("guestbook-view");
const urlText = document.getElementById("url-text");

function highlightNav() {
    const inGuestbook = !guestView.hidden;
    let current = inGuestbook ? "guestbook" : "";

    if (!inGuestbook) {
        sections.forEach(function (section) {
            if (section.getBoundingClientRect().top <= 140) {
                current = section.id;
            }
        });
    }

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
}

function route() {
    const hash = window.location.hash.slice(1);
    const showGuestbook = hash === "guestbook";

    infoView.hidden = showGuestbook;
    guestView.hidden = !showGuestbook;
    document.body.classList.toggle("view-guestbook", showGuestbook);
    urlText.textContent = showGuestbook ? "tep.com/guestbook" : "tep.com";

    if (showGuestbook) {
        window.scrollTo(0, 0);
    } else if (hash) {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView();
    }

    highlightNav();
}

window.addEventListener("hashchange", route);
window.addEventListener("scroll", highlightNav);
route();
