import { createElements } from "./create-elements.js";

createElements();

const soundsImage = document.querySelector('#sound-img');
soundsImage.addEventListener('click', function() {
  if (soundsImage.src.includes('sound-off3.png')) {
    soundsImage.src = 'assets/images/sound-on3.png';
  } else {
    soundsImage.src = 'assets/images/sound-off3.png';
  }
});

const changeThemeImage = document.querySelector('#theme-img');
changeThemeImage.addEventListener('click', function() {
  if (changeThemeImage.src.includes('sun-black.png')) {
    changeThemeImage.src = 'assets/images/moon-black.png';
  } else {
    changeThemeImage.src = 'assets/images/sun-black.png';
  }
});