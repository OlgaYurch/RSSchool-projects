const burgerBtn = document.querySelector('.burger-btn');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav-item');

burgerBtn.addEventListener('click', function() {
  header.classList.toggle('open');
});

navLinks.forEach(item => {
  item.addEventListener('click', function() {
    header.classList.remove('open');
  });
});