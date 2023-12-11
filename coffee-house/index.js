//burger-menu
const burgerBtn = document.querySelector('.burger-btn');
const header = document.querySelector('header');
//const body = document.querySelector('body');
const nav = document.querySelector('nav');
const navLinks = document.querySelector('li');
const menuPageLink = document.querySelector('.header-menu-link');
const menuPageLinkDisabled = document.getElementById('menu-link-disabled');

burgerBtn.addEventListener('click', function () {
    header.classList.toggle('open');
});
nav.addEventListener('click', event => {
    event._isClickWithInMenu = true;
});
navLinks.addEventListener('click', event => {
    if (event._isClickWithInMenu) return;
    header.classList.remove('open');
});
menuPageLink.addEventListener('click', event => {
    if (event._isClickWithInMenu) return;
    header.classList.remove('open');
});
menuPageLinkDisabled.addEventListener('click', event => {
    if (event._isClickWithInMenu) return;
    header.classList.remove('open');
});
/*body.addEventListener('click', event => {
    if (event._isClickWithInMenu) return;
    header.classList.remove('open')
});*/ /*разобраться - не срабатывает даже открытие при добавлении этого события*/