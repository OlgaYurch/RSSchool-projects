import ourPets from "./petslist.js";

// Burger Menu
document.querySelector('#burger-btn').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
  document.body.style.overflowY = 'hidden';
});
document.querySelectorAll('.nav-item').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.nav').classList.toggle('open');
    document.querySelector('.burger-btn').classList.toggle('open');
    document.body.style.overflowY = 'scroll';
  });
});
/*код не срабатывает, как нужно - закрывает при клике на любом месте меню и не закрывает меню при клике вне его
window.addEventListener('click', function(event) {
  if (event.target === document.querySelector('.main')) {
    document.querySelector('.nav').classList.toggle('open');
    document.querySelector('.burger-btn').classList.toggle('open');
    document.body.style.overflowY = 'scroll';
  };
});*/

//Modal Window
document.querySelectorAll('.slider-card').forEach((element) => {
  element.addEventListener('click', function () {
    const idOfCard = this.id;
    const pet = ourPets[idOfCard];

    document.querySelector('.modal-img').src = `${pet.img}`;
    document.querySelector('.modal-title').innerHTML = `${pet.name}`;
    document.querySelector('.modal-subtitle').innerHTML = `${pet.type} - ${pet.breed}`;
    document.querySelector('.modal-text').innerHTML = `${pet.description}`;
    document.querySelector('#age').innerHTML = `${pet.age}`;
    document.querySelector('#inoculations').innerHTML = `${pet.inoculations}`;
    document.querySelector('#diseases').innerHTML = `${pet.diseases}`;
    document.querySelector('#parasites').innerHTML = `${pet.parasites}`;

    document.querySelector('.modal-window').classList.toggle('open');
    document.body.style.overflowY = 'hidden';
  });
});
document.querySelector('.modal-btn').addEventListener('click', function () {
  document.querySelector('.modal-window').classList.toggle('open');
  document.body.style.overflowY = 'scroll';
});
window.addEventListener('click', function(event) {
  if (event.target === document.querySelector('.modal-window')) {
    document.querySelector('.modal-window').classList.toggle('open');
    document.body.style.overflowY = 'scroll';
  };
});