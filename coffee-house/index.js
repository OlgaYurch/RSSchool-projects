//burger-menu
const burgerBtn = document.querySelector('.burger-btn');
const header = document.querySelector('header');

burgerBtn.addEventListener('click', function () {
    header.classList.toggle('open');
});