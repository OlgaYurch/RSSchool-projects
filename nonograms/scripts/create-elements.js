import { cellSelection } from "./main.js";
import { newElement } from "./new-element.js";

function createGameField(rows, columns) {
  const gameField = newElement('div', 'game-field');
  const columnHints = newElement('div', 'col-cell-hint');
  const emptyCell = newElement('div', 'empty-cell');

  for (let j = 0; j < columns; j += 1) {
    const hintsCell = newElement('div', 'col-cell-hint', {'data-column': j});
    columnHints.append(hintsCell);
  };
  columnHints.prepend(emptyCell);
  gameField.append(columnHints);

  for (let i = 0; i < rows; i += 1) {
    const row = newElement('div', 'row');
    const rowHints = newElement('div', 'row-cell-hint', {'data-row': i});
    row.append(rowHints);
    for (let j = 0; j < columns; j += 1) {
      const cell = newElement('div', 'cell', {'data-row': i, 'data-column': j});
      row.append(cell);
    };
    gameField.append(row);
  };
  return gameField;
};

function createElements() {
  const gameContainer = newElement('div', 'game-container');
  const gameTitle = newElement('h1', 'game-title', {}, 'NONOGRAMS');

  const selects = newElement('div', 'selects');

  const changeTheme = newElement('img', 'img', {src: 'assets/images/sun-black.png', alt: 'Change Theme Button', id: 'theme-img'});

  const sounds = newElement('img', 'img', {src: 'assets/images/sound-off3.png', alt: 'Sound On/Off Button', id: 'sound-img'});

  const difficultySelector = newElement('select', 'select text', {id: 'difficulty'});
  const difficulties = ['Easy', 'Medium', 'Hard'];
  difficulties.forEach((difficulty) => {
    const difficultiesOption = newElement('option', 'text', {value: `${difficulty}`.toLowerCase()}, `${difficulty}`);
    difficultySelector.append(difficultiesOption);
  });

  const templatesSelector = newElement('select', 'select text', {id: 'templates'});

  const templatesByDifficulty = {
    easy: ['Cat', 'Cross', 'Heart', 'Square', 'Ship'],
    medium: ['Tree', 'Smile', 'Hause', 'Key', 'Hammer'],
    hard: ['Cake', 'Barbell', 'Envelope', 'Octopus', 'Snake']
  };
  const updateTemplates = (difficulty) => {
    templatesSelector.innerHTML = '';
    const templates = templatesByDifficulty[difficulty];
    templates.forEach((template) => {
      const templatesOption = newElement('option', 'text', {value: `${template}`.toLowerCase()}, `${template}`);
      templatesSelector.append(templatesOption);
    });
  };

  const gameFieldAndBtns = newElement('div', 'game-field-and-btns');

  const gameFieldSizes = {
    easy: {rows: 5, columns: 5},
    medium: {rows: 10, columns: 10},
    hard: {rows: 15, columns: 15}
  };
  const updateGameField = () => {
    const {rows, columns} = gameFieldSizes[difficultySelector.value];
    const existingGameField = document.querySelector('.game-field');
    if (existingGameField) {
        existingGameField.remove();
    };
    const currentGameField = createGameField(rows, columns);
    gameFieldAndBtns.prepend(currentGameField);
  };

  const currentGameField = createGameField(5, 5);
  updateTemplates('easy');

  difficultySelector.addEventListener('change', (event) => {
    updateTemplates(event.target.value);
    updateGameField();
    cellSelection();
  });

  const btnsContainer = newElement('div', 'btns-container');
  const randomGameBtn = newElement('button', 'btn', {}, 'Random Game');
  const saveGameBtn = newElement('button', 'btn', {}, 'Save Game');
  const continueGameBtn = newElement('button', 'btn', {}, 'Continue Game');
  const resetGameBtn = newElement('button', 'btn', {}, 'Reset Game');
  const solutionBtn = newElement('button', 'btn', {}, 'Solution');

  const resultsContainer = newElement('div', 'results-container');
  const resultsContainerTitle = newElement('h2', 'text-small', {}, 'High score table');
  const resultsList = newElement('ul', 'results-list');
  //временная таблица (для проверки правильности кода), заменить на извлеченную из Local Storage
  const temporaryResults = [
    { templateName: "Cat", difficulty: "Easy", time: "50 seconds" },
    { templateName: "Octopus", difficulty: "Hard", time: "300 seconds" },
    { templateName: "Hammer", difficulty: "Medium", time: "150 seconds" }
  ];
  temporaryResults.forEach((result) => {
    const resultItem = newElement('li', 'result-item text-item', {}, `Template: ${result.templateName}. Difficulty: ${result.difficulty}. Time: ${result.time}`);
    resultsList.appendChild(resultItem);
  });

  document.body.append(gameContainer);
  gameContainer.append(gameTitle, selects, gameFieldAndBtns, resultsContainer);
  selects.append(difficultySelector, templatesSelector, sounds, changeTheme);
  gameFieldAndBtns.append(currentGameField, btnsContainer);
  btnsContainer.append(randomGameBtn, saveGameBtn, continueGameBtn, resetGameBtn, solutionBtn);
  resultsContainer.append(resultsContainerTitle, resultsList);
};

export {createElements};