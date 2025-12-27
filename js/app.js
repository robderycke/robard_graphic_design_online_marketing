// Voorbeeld van DOM selectie en Event handling
const topBtn = document.querySelector('.js-back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        topBtn.style.display = "block"; // Of gebruik een classList.add('is-visible')
    } else {
        topBtn.style.display = "none";
    }
});