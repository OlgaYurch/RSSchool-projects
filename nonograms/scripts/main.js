import { createElements } from "./create-elements.js";
import { newElement } from "./new-element.js";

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

function cellSelection() {
  const cells = document.querySelectorAll('.cell');
  console.log(cells);
  cells.forEach((cell) => {
    const newCell = newElement('div', 'cell');

    newCell.addEventListener('click', (event) => {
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
      if(newCell.textContent === '') {
        newCell.textContent = 'X';
        newCell.style.backgroundColor = '#ffffff';
      } else {
        newCell.textContent = '';
      };
    });
    cell.parentNode.replaceChild(newCell, cell);
  });
};
cellSelection();

export {cellSelection};
