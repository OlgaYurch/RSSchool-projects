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
const currentDifficultValue = newElement('p', 'text', {}, 'Easy');
const currentRound = newElement('div', 'current-round', {});
currentRound.style.display = 'none';
let currentCountRound = 1;
const totalCountRound = 5;
const currentRoundName = newElement('p', 'text text-bold', {}, 'Current Round:');
const currentRoundValue = newElement('p', 'text', {}, `${currentCountRound} / ${totalCountRound}`);

const buttonsContainer = newElement('div', 'btns-container', {});
const startButton = newElement('button', 'button', {}, 'Start');
const repeatButton = newElement('button', 'button', {}, 'Repeat the sequence');
repeatButton.style.display = 'none';
const nextButton = newElement('button', 'button', {}, 'Next round');
nextButton.style.display = 'none';
const newGameButton = newElement('button', 'button', {}, 'New Game');
newGameButton.style.display = 'none';

const userInputField = newElement('input', 'user-input text', {type: 'text', placeholder: 'Enter your letters here...'});
userInputField.style.display = 'none';

const virtualKeyboard = newElement('div', 'virtual-keyboard', {});
for (let i = 0; i <= 9; i += 1) {
  const key = newElement('button', 'key', {value: `${i}`}, `${i}`);
  virtualKeyboard.append(key);
};

const feedbackMessage = newElement('div', 'feedback-message text', {}, 'You can choose the difficulty level. Press "Start" to start playing on the current difficulty.');
feedbackMessage.style.display = 'none';
const modalForFeedback = newElement('dialog', 'dialog text', {});
const modalMessage = newElement('p', 'modal-message text', {}, '');
const modalButton = newElement('button', 'button', {}, 'OK');

document.body.append(gameContainer);
gameContainer.append(header, gameInfo, buttonsContainer, userInputField, virtualKeyboard, feedbackMessage, modalForFeedback);
gameInfo.append(difficultySelector, currentGameInfo);
currentGameInfo.append(currentDifficult, currentRound);
currentDifficult.append(currentDifficultName, currentDifficultValue);
currentRound.append(currentRoundName, currentRoundValue);
buttonsContainer.append(startButton, repeatButton, nextButton, newGameButton);
modalForFeedback.append(modalMessage, modalButton);

isReset = false;
let currentSequence = [];

function updateKeyboard(difficulty) {
  virtualKeyboard.innerHTML = '';
  if (difficulty === 'easy') {
    for (let i = 0; i <= 9; i += 1) {
      const key = newElement('button', 'key', {value: `${i}`}, `${i}`);
      virtualKeyboard.append(key);
    };
  } else if (difficulty === 'medium') {
    for (let i = 65; i <= 90; i += 1) {
      const key = newElement('button', 'key', {value: String.fromCharCode(i)}, String.fromCharCode(i));
      virtualKeyboard.append(key);
    };
  } else if (difficulty === 'hard') {
    for (let i = 0; i <= 9; i += 1) {
      const key = newElement('button', 'key', {value: `${i}`}, `${i}`);
      virtualKeyboard.append(key);
    };
    for (let i = 65; i <= 90; i += 1) {
      const key = newElement('button', 'key', {value: String.fromCharCode(i)}, String.fromCharCode(i));
      virtualKeyboard.append(key);
    };
  };
};


virtualKeyboard.addEventListener('click', (event) => {
  if (event.target.classList.contains('key')) {
    const value = event.target.value;
    userInputField.value += value;
  };
});

document.addEventListener('keydown', (event) => {
  const key = event.key;
  const difficultyLevel = difficultySelector.value;
  if (key === ' ' || key === 'Enter') {
    event.preventDefault();
  };
  if (difficultyLevel === 'easy') {
    if (key >= '0' && key <= '9') {
      userInputField.value += key;
    };
  } else if (difficultyLevel === 'medium') {
    if (key.match(/[a-zA-Z]/)) {
      userInputField.value += key;
    };
  } else if (difficultyLevel === 'hard') {
    if (key >= '0' && key <= '9' || key.match(/[a-zA-Z]/)) {
      userInputField.value += key;
    };
  };
});


difficultySelector.addEventListener('change', (event) => {
  const valueOfDifficulty = event.target.value;
  currentDifficultValue.textContent = valueOfDifficulty.charAt(0).toUpperCase() + valueOfDifficulty.slice(1);
  updateKeyboard(valueOfDifficulty);
  userInputField.value = '';
});


startButton.addEventListener('click', () => {
  isReset = false;
  difficultySelector.disabled = true;
  difficultySelector.style.cursor = 'not-allowed';
  currentRound.style.display = 'flex';
  startButton.style.display = 'none';
  repeatButton.style.display = 'block';
  repeatButton.disabled = false;
  newGameButton.style.display = 'block';
  userInputField.style.display = 'block';
  userInputField.value = '';
  feedbackMessage.textContent = 'Memorise and repeat the symbols that will be highlighted. Go through five rounds to win. You can repeat the sequence only once per round.';

  const difficultyLevel = difficultySelector.value;
  currentSequence = createSymbolsSequence(difficultyLevel);
  showSymbolsSequence(currentSequence);
  userInputField.setAttribute('maxlength', currentSequence.length); //разобраться, не работает ограничение (можно ввести больше символов)
});

function createSymbolsSequence(difficulty) {
  let symbols = [];
  let sequence = [];

  if (difficulty === 'easy') {
    for (let i = 0; i <= 9; i += 1) {
      symbols.push(i);
    };
  } else if (difficulty === 'medium') {
    for (let i = 65; i <= 90; i += 1) {
      symbols.push(String.fromCharCode(i).toLowerCase());
      symbols.push(String.fromCharCode(i).toUpperCase());
    };
  } else if (difficulty === 'hard') {
    for (let i = 0; i <= 9; i += 1) {
      symbols.push(i);
    };
    for (let i = 65; i <= 90; i += 1) {
      symbols.push(String.fromCharCode(i).toLowerCase());
      symbols.push(String.fromCharCode(i).toUpperCase());
    };
  };

  const lengthOfSequence = currentCountRound * 2;
  for (let i = 0; i < lengthOfSequence; i += 1) {
    const randomIndex = Math.floor(Math.random() * symbols.length);
    sequence.push(symbols[randomIndex]);
  };
  console.log(sequence); //оставить для удобства проверки работы
  return sequence;
};

function showSymbolsSequence(sequence) {
  if (isReset) {
    return;
  };
  let index = 0;
  let interval = setInterval(() => {
    if (isReset) {
      clearInterval(interval);
    }
    if (index < sequence.length) {
      const keyToHighlight = virtualKeyboard.querySelector(`.key[value='${sequence[index]}']`);
      if (keyToHighlight) {
        keyToHighlight.classList.add('highlight');
        setTimeout(() => {
          keyToHighlight.classList.remove('highlight');
        }, 500);
      }
      index += 1;
    } else {
      clearInterval(interval);
    }
  }, 1000);
};

//функция не учитывает переход по уровням; доделать после того, как разберусь с работой поля для ввода текста
function nextRound() {
  if (currentCountRound < totalCountRound) {
    currentCountRound += 1;
    currentRoundValue.textContent = `${currentCountRound} / ${totalCountRound}`;
    const difficultyLevel = difficultySelector.value;
    currentSequence = createSymbolsSequence(difficultyLevel);
    showSymbolsSequence(currentSequence);
    userInputField.setAttribute('maxlength', currentSequence.length);
  } else {
    showModalMessage('You win! Click "New Game" to start the game again', false); // сделать переход на следующий уровень сложности
    nextButton.style.display = 'none';
  };
};

nextButton.addEventListener('click', nextRound);

modalButton.addEventListener('click', () => {
  modalForFeedback.close();
});

newGameButton.addEventListener('click', resetGame);

function resetGame() {
  isReset = true;
  difficultySelector.disabled = false;
  difficultySelector.style.cursor = 'pointer';
  currentRound.style.display = 'none';
  startButton.style.display = 'block';
  repeatButton.style.display = 'none';
  nextButton.style.display = 'none';
  newGameButton.style.display = 'none';
  userInputField.style.display = 'none';
  const valueOfDifficulty = `${difficultySelector.value}`;
  currentDifficultValue.textContent = valueOfDifficulty.charAt(0).toUpperCase() + valueOfDifficulty.slice(1);
  updateKeyboard(valueOfDifficulty);
  feedbackMessage.textContent = 'Press "Start" to start a new game at the same difficulty level. But you can choose a different difficulty level. ';
};


function showModalMessage(message, isError) {
  modalForFeedback.showModal();
  modalMessage.textContent = message;
  if (isError) {
    repeatButton.style.display = 'block';
    nextButton.style.display = 'none';
  } else {
    repeatButton.style.display = 'none';
    nextButton.style.display = 'block';
  };
};

// //не работает, не смогла проверить; возможно, нужно userInput сделать массивом
// userInputField.addEventListener('input', () => {
//   console.log('Input event triggered');
//   console.log(userInputField.value);

//   for (let i = 0; i < userInput.length; i += 1) {
//     if (userInput[i] !== currentSequence[i]) {
//       showModalMessage('Error! Must be a different value. You can repeat the sequence (button "Repeat the Sequence") or start a new game (button "New Game")', true);
//       return;
//     };
//   };
//   if (userInput.length === currentSequence.length) {
//     showModalMessage('You have passed the round! Click "Next" to start the next round or "New Game" to start a new game', false);
//   };
// });


repeatButton.addEventListener('click', () => {
  userInputField.value = '';
  const difficultyLevel = difficultySelector.value;
  currentSequence = createSymbolsSequence(difficultyLevel);
  showSymbolsSequence(currentSequence);
  repeatButton.disabled = true;
});