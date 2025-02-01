import { createElements } from "./create-elements.js";

createElements();

const soundsImage = document.querySelector('.sound-img');
soundsImage.addEventListener('click', function() {
  if (soundsImage.src.includes('sound-off3.png')) {
    soundsImage.src = 'assets/images/sound-on3.png';
  } else {
    soundsImage.src = 'assets/images/sound-off3.png';
  }
});