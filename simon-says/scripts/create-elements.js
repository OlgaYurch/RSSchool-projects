function newElement(tag, className, attributes={}, textContent = '') {
  const element = document.createElement(tag);
  if(className) {
    element.className = className;
  };
  for (const key in attributes) {
    if (attributes.hasOwnProperty(key)) {
      element.setAttribute(key, attributes[key]);
      };
    };
  if(textContent) {
    element.textContent = textContent;
  }
  return element;
};

newElement();

function createGameFild() {
  const gameContainer = newElement('div', 'game-container', {});

  const header = newElement('h1', 'header', {}, 'Simon Says Game');

  const gameInfo = newElement('div', 'game-info', {});

  const difficultySelector = newElement('select', 'text', {});
  const difficulties = ['Easy', 'Medium', 'Hard'];
  difficulties.forEach((dufficulty) => {
    const option = newElement('option', 'text', {value: `${dufficulty}`.toLowerCase()}, `${dufficulty}`);
    difficultySelector.append(option);
  });

  const currentGameInfo = newElement('div', 'current-game-info', {});
  const currentDifficult = newElement('div', 'current-difficult', {});
  const currentDifficultName = newElement('p', 'text text-bold', {}, 'Current Difficult:');
  const currentDifficultValue = newElement('p', 'text', {}, 'Зависит от выбранного option');
  const currentRound = newElement('div', 'current-round', {});
  const currentRoundName = newElement('p', 'text text-bold', {}, 'Current Round:');
  const currentRoundValue = newElement('p', 'text', {}, 'Счетчик добавить');

  const buttonsContainer = newElement('div', 'btns-container', {});
  const startButton = newElement('button', 'button', {}, 'Start');
  const repeatButton = newElement('button', 'button', {}, 'Repeat the sequence');
  const newGameButton = newElement('button', 'button', {}, 'New Game');

  const userInputField = newElement('input', 'user-input text', {readOnly: true, placeholder: 'Enter your letters here...'});

  const virtualKeyboard = newElement('div', 'virtual-keyboard', {});
  for (let i = 0; i <= 9; i += 1) {
    const key = newElement('button', 'key', {value: `${i}`}, `${i}`);
    virtualKeyboard.append(key);
  };

  const feedbackMessage = newElement('div', 'feedback-message text', {}, 'Here will be feedback message for user if it needs');

  document.body.append(gameContainer);
  gameContainer.append(header, gameInfo, buttonsContainer, userInputField, virtualKeyboard, feedbackMessage);
  gameInfo.append(difficultySelector, currentGameInfo);
  currentGameInfo.append(currentDifficult, currentRound);
  currentDifficult.append(currentDifficultName, currentDifficultValue);
  currentRound.append(currentRoundName, currentRoundValue);
  buttonsContainer.append(startButton, repeatButton,newGameButton);
};

export {createGameFild};