import ourPets from "./petslist.js";

// Burger Menu
document.querySelector('#burger-btn').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});
document.querySelectorAll('.nav-item').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.nav').classList.toggle('open');
    document.querySelector('.burger-btn').classList.toggle('open');
  });
});
/* такой код не работает - includes is not a function
document.addEventListener('click', (event) => {
  const block = document.querySelector('#nav');
  if (!event.includes(block)) {
    document.querySelector('.nav').classList.remove('open');
    document.querySelector('.burger-btn').classList.toggle('open');
  }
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