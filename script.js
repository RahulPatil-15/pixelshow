const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");
const photos = document.querySelectorAll(".gallery img");

photos.forEach((photo) => {
    photo.addEventListener("click", () => {
        lightboxImg.src = photo.src.replace("/600/400", "/1200/800");
        lightboxImg.alt = photo.alt;
        lightboxCaption.textContent = photo.nextElementSibling.textContent;
        lightbox.showModal();
    });
});

closeButton.addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click",(event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});