'use strict';

const images = [
    "/public/assets/images/Colorful Paper Spaceship.png",
    "/public/assets/images/Color Paper Spaceship.png",
    "/public/assets/images/spaceship.png",
    "/public/assets/images/ABCDE-kite2.png",
    // Add more image paths here as you add images
];
const alts = [
    "A sleek spacecraft soaring through the stars",
    "A color paper spaceship",
    "A tipical spaceship illustration",
    "A group of four five kids making a paper kite",
];
let current = 0;
function showImage(index) {
    const img = document.getElementById("carousel-img");
    img.src = images[index];
    img.alt = alts[index];
}
function prevImage() {
    current = (current - 1 + images.length) % images.length;
    showImage(current);
}
function nextImage() {
    current = (current + 1) % images.length;
    showImage(current);
}