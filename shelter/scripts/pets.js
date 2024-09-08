import ourPets from "./petslist.js";

// Burger Menu
document.querySelector('#burger-btn').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});
document.querySelectorAll('.nav-item-pets').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.nav').classList.toggle('open');
    document.querySelector('.burger-btn').classList.toggle('open');
  });
});

//Modal Window
document.querySelectorAll('.slider-card-pets').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.modal-window').classList.toggle('open');
  });
});
document.querySelector('.modal-btn').addEventListener('click', function () {
  document.querySelector('.modal-window').classList.toggle('open');
});
