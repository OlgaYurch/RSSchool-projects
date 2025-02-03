import { createElements } from "./create-elements.js";
import { newElement } from "./new-element.js";
import { addHints } from "./add-hints.js";

createElements();

const root = document.querySelector(':root');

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
  root.classList.toggle('dark');
  if (changeThemeImage.src.includes('sun-black.png')) {
    changeThemeImage.src = 'assets/images/moon-black.png';
    changeThemeImage.style.filter = 'invert(100%)';
    soundsImage.style.filter = 'invert(100%)';
  } else {
    changeThemeImage.src = 'assets/images/sun-black.png';
    changeThemeImage.style.filter = 'none';
    soundsImage.style.filter = 'none';
  }
});

function cellSelection() {
  const cells = document.querySelectorAll('.cell');
  const audio = new Audio('assets/sounds/nazhatie-knopki.mp3');
  function audioClick() {
    if (soundsImage.src.includes('sound-on3.png')) {
      audio.currentTime = 0;
      audio.play();
    };
  };
  cells.forEach((cell) => {
    const newCell = newElement('div', 'cell');

    newCell.addEventListener('click', (event) => {
      audioClick();
      if(event.button === 0) {
        if(newCell.style.backgroundColor === 'rgb(0, 0, 0)') {
          newCell.style.backgroundColor = '#ffffff';
        } else {
          newCell.style.backgroundColor = '#000000';
        };
      };
    });
    newCell.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      audioClick();
      if(newCell.textContent === '') {
        newCell.textContent = 'X';
        newCell.style.backgroundColor = '#ffffff';
        newCell.style.color = '#000000';
      } else {
        newCell.textContent = '';
      };
    });
    cell.parentNode.replaceChild(newCell, cell);
  });
};
cellSelection();

addHints('cat');
const templateSelector = document.querySelector('#templates');
templateSelector.addEventListener('change', (event) => {
  const currentTemplate = event.target.value;
  addHints(currentTemplate);
});

export {cellSelection};
