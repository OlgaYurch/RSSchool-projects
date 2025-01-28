import { newElement } from "./new-element.js";

function createElements() {
  const gameContainer = newElement('div', 'game-container');
  const gameTitle = newElement('h1', 'game-title', {}, 'Nonograms');
  const btnsContainer = newElement('div', 'btns-container');
  const randomGameBtn = newElement('button', 'btn', {}, 'Random Game');
  const saveGameBtn = newElement('button', 'btn', {}, 'Save Game');
  const continueGameBtn = newElement('button', 'btn', {}, 'Continue Game');
  const resetGameBtn = newElement('button', 'btn', {}, 'Reset Game');
  const solutionBtn = newElement('button', 'btn', {}, 'Solution');

  document.body.append(gameContainer);
  gameContainer.append(gameTitle, btnsContainer);
  btnsContainer.append(randomGameBtn, saveGameBtn, continueGameBtn, resetGameBtn, solutionBtn);
};

export {createElements};