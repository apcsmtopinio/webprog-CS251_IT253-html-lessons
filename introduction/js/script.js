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
