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
  document.body.append(gameContainer);

  const header = newElement('h1', 'header', {}, 'Simon Says Game');
  gameContainer.append(header);

  const gameInfo = newElement('div', 'game-info', {});
  gameContainer.append(gameInfo);

  const difficultySelector = newElement('select', 'text', {});
  const difficulties = ['Easy', 'Medium', 'Hard'];
  difficulties.forEach((dufficulty) => {
    const option = newElement('option', 'text', {value: `${dufficulty}`.toLowerCase()}, `${dufficulty}`);
    difficultySelector.append(option);
  });
  gameInfo.append(difficultySelector);

  const currentGameInfo = newElement('div', 'current-game-info', {});
  gameInfo.append(currentGameInfo);

  const currentDifficult = newElement('div', 'current-difficult', {});
  currentGameInfo.append(currentDifficult);

  const currentDifficultName = newElement('p', 'text text-bold', {}, 'Current Difficult:');
  currentDifficult.append(currentDifficultName);

  const currentDifficultValue = newElement('p', 'text', {}, 'Зависит от выбранного option');
  currentDifficult.append(currentDifficultValue);

  const currentRound = newElement('div', 'current-round', {});
  currentGameInfo.append(currentRound);

  const currentRoundName = newElement('p', 'text text-bold', {}, 'Current Round:');
  currentRound.append(currentRoundName);

  const currentRoundtValue = newElement('p', 'text', {}, 'Счетчик добавить');
  currentRound.append(currentRoundtValue);

  const buttonsContainer = newElement('div', 'btns-container', {});
  gameContainer.append(buttonsContainer);

  const startButton = newElement('button', 'button', {}, 'Start');
  buttonsContainer.append(startButton);

  const repeatButton = newElement('button', 'button', {}, 'Repeat the sequence');
  buttonsContainer.append(repeatButton);

  const newGameButton = newElement('button', 'button', {}, 'New Game');
  buttonsContainer.append(newGameButton);

  const userInputField = newElement('input', 'user-input text', {readOnly: true, placeholder: 'Enter your letters here...'});
  gameContainer.append(userInputField);

  const virtualKeyboard = newElement('div', 'virtual-keyboard', {});
  for (let i = 0; i <= 9; i += 1) {
    const key = newElement('button', 'key', {value: `${i}`}, `${i}`);
    virtualKeyboard.append(key);
  };
  gameContainer.append(virtualKeyboard);

  const feedbackMessage = newElement('div', 'feedback-message text', {}, 'Here will be feedback message for user if it needs');
  gameContainer.append(feedbackMessage);

};

export {createGameFild};