const pianoKeys = [
  { label: 'C', note: 'C4', code: 'KeyA', displayKey: 'A', keyColor: 'white', frequency: 261.63 },
  { label: 'C-sharp or D-flat', note: 'C#4', code: 'KeyW', displayKey: 'W', keyColor: 'black', frequency: 277.18 },
  { label: 'D', note: 'D4', code: 'KeyS', displayKey: 'S', keyColor: 'white', frequency: 293.66 },
  { label: 'D-sharp or E-flat', note: 'D#4', code: 'KeyE', displayKey: 'E', keyColor: 'black', frequency: 311.13 },
  { label: 'E', note: 'E4', code: 'KeyD', displayKey: 'D', keyColor: 'white', frequency: 329.63 },
  { label: 'F', note: 'F4', code: 'KeyF', displayKey: 'F', keyColor: 'white', frequency: 349.23 },
  { label: 'F-sharp or G-flat', note: 'F#4', code: 'KeyT', displayKey: 'T', keyColor: 'black', frequency: 369.99 },
  { label: 'G', note: 'G4', code: 'KeyG', displayKey: 'G', keyColor: 'white', frequency: 392.00 },
  { label: 'G-sharp or A-flat', note: 'G#4', code: 'KeyY', displayKey: 'Y', keyColor: 'black', frequency: 415.30 },
  { label: 'A', note: 'A4', code: 'KeyH', displayKey: 'H', keyColor: 'white', frequency: 440.00 },
  { label: 'A-sharp or B-flat', note: 'A#4', code: 'KeyU', displayKey: 'U', keyColor: 'black', frequency: 466.16 },
  { label: 'B', note: 'B4', code: 'KeyJ', displayKey: 'J', keyColor: 'white', frequency: 493.88 },
  { label: 'C', note: 'C5', code: 'KeyK', displayKey: 'K', keyColor: 'white', frequency: 523.25 },
  { label: 'C-sharp or D-flat', note: 'C#5', code: 'KeyI', displayKey: 'I', keyColor: 'black', frequency: 554.37 },
  { label: 'D', note: 'D5', code: 'KeyL', displayKey: 'L', keyColor: 'white', frequency: 587.33 },
  { label: 'D-sharp or E-flat', note: 'D#5', code: 'KeyO', displayKey: 'O', keyColor: 'black', frequency: 622.25 },
  { label: 'E', note: 'E5', code: 'KeyP', displayKey: 'P', keyColor: 'white', frequency: 659.25 }
];

const userPianoKeys = new Map();

function newElement(tag, className, attributes={}, textContent = '') {
  const element = document.createElement(tag);

  if(className) {
    element.className = className;
  };

  for (const key in attributes) {
    if (!attributes.hasOwnProperty(key)) continue;
    if (key === 'dataset' && typeof attributes.dataset === 'object') {
      for (const dataKey in attributes.dataset) {
        element.dataset[dataKey] = attributes.dataset[dataKey];
      }
    } else {
      element.setAttribute(key, attributes[key]);
    };
  };

  if(textContent) {
    element.textContent = textContent;
  };

  return element;
};

function createApp() {
  const appContainer = newElement('div', 'app-container', {});

  const header = newElement('header', 'main-block-wrapper header', {});
  const appTitle = newElement('h1', 'app-title', {}, 'Virtual Piano');

  const main = newElement('main', 'main-block-wrapper main', {});
  const controlsSection = newElement('section', 'controls-section', {'aria-label': 'Controls'});
  const labelToMusicInputField = newElement('label', 'label-to-music-input-field', {for: 'music-field'}, 'Enter letters to play music');
  const inputWrapper = newElement('div', 'input-wrapper', {});
  const musicInputField = newElement('input', 'music-input-field', {
    type: 'text',
    id: 'music-field',
    maxlength: '34',
    'aria-label': 'Field for entering letters to play music'
  });
  const crearButton = newElement('span', 'clear-btn', {
    role: 'button',
    'aria-label': 'Clear input field'
  }, 'x');
  const inputHint = newElement('p', 'input-hint', {}, 'You can only enter the letters indicated on the keys');
  const playNotesButton = newElement('button', 'play-btn', {
    type: 'button',
    'aria-label': 'Click to play notes in input field'
  }, 'Play notes');
  const keysSection = newElement('section', 'keys-section', {'aria-label': 'Piano keys'});
  const pianoKeysContainer = newElement('div', 'piano-keys-container', {});
  pianoKeys.forEach(({ label, note, code, displayKey, keyColor }) => {
    const keyContainer = newElement('div', `key-container key-container-${keyColor}`, {
      dataset: {
        note: note,
        code: code,
        displayKey: displayKey
      }
    });
    const keyButton = newElement('button', `key ${keyColor}`, {
      type: 'button',
      role: 'radio',
      'aria-label': label,
      'aria-checked': 'false'
    }, displayKey);
    const editIcon = newElement('div', `key-edit-icon key-edit-icon-${keyColor}`, {
      role: 'button',
      tabindex: '0',
      'aria-label': 'Edit key label',
      dataset: {
        action: 'edit'
      }
    }, '⚙');
    const editInput = newElement('input', 'key-edit-input', {
      type: 'text',
      maxlength: '1',
      tabindex: '-1',
      value: displayKey,
      name: `edit-${note}`,
      'aria-label': 'Edit key label input'
    });
    editInput.style.opacity = '0';

    keyContainer.append(keyButton, editIcon, editInput);
    pianoKeysContainer.append(keyContainer);
  });
  const editMessageField = newElement('div', 'edit-message', {});
  editMessageField.style.opacity = '0';
  keysSection.append(pianoKeysContainer, editMessageField);

  const footer = newElement('footer', 'main-block-wrapper footer', {});
  const schoolLogo = newElement('a', 'footer-logo school-logo', {
    href: 'https://rs.school/courses/javascript',
    target: '_blank',
    'aria-label': "Link to RS School site"
  });
  const appCreationYear = newElement('p', 'footer-text', {}, '2025');
  const usernameCreatorLogo = newElement('a', 'footer-logo user-logo', {
    href: 'https://github.com/OlgaYurch',
    target: '_blank',
    'aria-label': "Link to creator's GitHub account"
  });

  header.append(appTitle);
  footer.append(schoolLogo, appCreationYear, usernameCreatorLogo);
  inputWrapper.append(musicInputField, crearButton, inputHint);
  controlsSection.append(labelToMusicInputField, inputWrapper, playNotesButton);
  main.append(controlsSection, keysSection);
  appContainer.append(header, main, footer);
  document.body.prepend(appContainer);
};

createApp();

function playTone(frequency, duration = 0.5) {
  const audioCtx = new AudioContext();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gainNode.gain.value = 0.2;

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + duration);
};


function playKey(code) {
  const key = pianoKeys.find(item => {
    const override = userPianoKeys.get(item.note);
    const actualCode = override?.code || item.code;
    return actualCode === code;
  });
  if (!key) return;
  playTone(key.frequency);

  const keyContainer = document.querySelector(`.key-container[data-code="${code}"]`);
  const button = keyContainer.querySelector('.key');
  if (button) {
    button.classList.add('active');
    setTimeout(() => {
      button.classList.remove('active');
    }, 400);
  };
};

function handleKeydown(event) {
  playKey(event.code);
};

document.querySelectorAll('.key').forEach(button => {
  button.addEventListener('click', () => {
    const keyContainer = button.closest('.key-container');
    const code = keyContainer.dataset.code;
    playKey(code);
    button.blur();
  });
});

const musicInputField = document.querySelector('.music-input-field');
const clearButton = document.querySelector('.clear-btn');
const inputHint = document.querySelector('.input-hint');
clearButton.addEventListener('click', () => {
  musicInputField.value = '';
  clearButton.style.display = 'none';
  musicInputField.focus();
});

function playNotes(sequence) {
  const delay = 500;
  let index = 0;
  disableInteraction();

  function playNext() {
    if (index >= sequence.length) {
      enableInteraction();
      return;
    };
    const char = sequence[index].toUpperCase();
    const keyObj = pianoKeys.find(key => {
      const override = userPianoKeys.get(key.note);
      const label = override?.displayKey || key.displayKey;
      return label === char;
    });
    if (keyObj) {
      playKey(keyObj.code);
    }
    index++;
    setTimeout(playNext, delay);
  };
  playNext();
};

const playNotesButton = document.querySelector('.play-btn');
playNotesButton.addEventListener('click', () => {
  const inputText = musicInputField.value.trim();
  if (inputText) {
    playNotes(inputText);
  };
});

function getKeyFromPhysicalCode(code) {
  const physicalKeyMatch = pianoKeys.find(item => item.code === code);
  if (!physicalKeyMatch) {
    return null;
  }
  return physicalKeyMatch.displayKey;
};

let isLocked = false;
musicInputField.addEventListener('keydown', (event) => {
  if (isLocked || isInputAtMaxLength()) return;
  event.preventDefault();
  const matchedKey = pianoKeys.find(item => {
    const override = userPianoKeys.get(item.note);
    const actualCode = override?.code || item.code;
    return actualCode === event.code;
  });
  if (matchedKey) {
    const override = userPianoKeys.get(matchedKey.note);
    const displayChar = override?.displayKey || matchedKey.displayKey;
    musicInputField.value += displayChar;
    clearButton.style.display = 'block';
    playKey(event.code);
  } else {
    isLocked = true;
    const originalText = inputHint.textContent;
    disableInteraction('You are trying to enter an invalid character');
    setTimeout(() => {
      isLocked = false;
      enableInteraction(originalText);
      musicInputField.focus();
    }, 2000);
  }
});

function isInputAtMaxLength() {
  const maxLength = musicInputField.maxLength;
  const currentLength = musicInputField.value.length;
  const originalText = inputHint.textContent;
  if (currentLength >= maxLength) {
    disableInteraction('You have entered the maximum number of characters possible');
    setTimeout(() => {
      enableInteraction(originalText);
    }, 2000);
    return true;
  }
  return false;
};

function disableInteraction(message = '') {
  if(message) {
    inputHint.textContent = message;
    inputHint.classList.add('warning');
    musicInputField.classList.add('warning');
  }
  musicInputField.disabled = true;
  playNotesButton.disabled = true;
  playNotesButton.classList.add('disabled');
  document.body.classList.add('no-interactive');
  document.querySelectorAll('.key-edit-icon').forEach(icon => {
    icon.classList.add('disabled');
  });
  document.removeEventListener('keydown', handleKeydown);
  if (currentEditingInput) {
    currentEditingInput.disabled = false;
    currentEditingInput.tabIndex = 0;
    currentEditingInput.style.pointerEvents = 'auto';
  }
};

function enableInteraction(originalText = '') {
  if(originalText) {
    inputHint.textContent = originalText;
    inputHint.classList.remove('warning');
    musicInputField.classList.remove('warning');
  }
  musicInputField.disabled = false;
  playNotesButton.disabled = false;
  playNotesButton.classList.remove('disabled');
  document.body.classList.remove('no-interactive');
  document.querySelectorAll('.key-edit-icon').forEach(icon => {
    icon.classList.remove('disabled');
  });
  document.addEventListener('keydown', handleKeydown);
  if (currentEditingInput) {
    currentEditingInput.disabled = false;
    currentEditingInput.tabIndex = 0;
    currentEditingInput.style.pointerEvents = 'auto';
  }
  musicInputField.focus();
};

let currentEditingInput = null;
let originalDisplayKey = null;
const keysSection = document.querySelector('.keys-section');
const messageField = document.querySelector('.edit-message');

keysSection.addEventListener('click', (event) => {
  const editIcon = event.target.closest('.key-edit-icon');
  if (!editIcon) return;

  const container = editIcon.closest('.key-container');
  const editInput = container.querySelector('.key-edit-input');
  const button = container.querySelector('.key');
  const currentValue = button.textContent;
  if (currentEditingInput && currentEditingInput !== editInput) {
    cancelEdit();
  };
  currentEditingInput = editInput;
  originalDisplayKey = currentValue;
  editInput.value = currentValue;
  editInput.style.opacity = '1';
  editInput.style.pointerEvents = 'auto';
  editInput.focus();
  editInput.select();
  showMessage('You are editing key labels. Press Escape to cancel. Press Enter to save.');
  disableInteraction();
});

keysSection.addEventListener('keydown', (event) => {
  if (!currentEditingInput || event.target !== currentEditingInput) return;
  event.preventDefault();
  if (event.key === 'Escape') {
    cancelEdit();
    return;
  };
  if (event.key === 'Enter') {
    const newChar = currentEditingInput.value.toUpperCase();
    const isValid = /^[A-Z]$/.test(newChar);
    if (!isValid) {
      showMessage('Only English letters A–Z are allowed.', true);
      currentEditingInput.select();
      return;
    };
    const currentContainer = currentEditingInput.closest('.key-container');
    const currentNote = currentContainer.dataset.note;
    const isDuplicate = pianoKeys.some(key => {
      const override = userPianoKeys.get(key.note);
      const label = override?.displayKey || key.displayKey;
      return label === newChar && key.note !== currentNote;
    });
    if (isDuplicate) {
      showMessage('This letter is already assigned to another key. Choose a different one.', true);
      currentEditingInput.select();
      return;
    };
    const container = currentEditingInput.closest('.key-container');
    const button = container.querySelector('.key');
    const code = container.dataset.code;
    button.textContent = newChar;
    container.dataset.displayKey = newChar;
    container.dataset.code = `Key${newChar.toUpperCase()}`;
    const keyObj = pianoKeys.find(item => item.code === code);
    if (keyObj) {
      const newCode = `Key${newChar.toUpperCase()}`;
      userPianoKeys.set(keyObj.note, {displayKey: newChar, code: newCode});
    };
    cancelEdit();
    return;
  };
  if (event.key === 'Backspace' || event.key === 'Delete') {
    currentEditingInput.value = '';
    return;
  };
  const physicalChar = event.code.replace(/^Key/, '').toUpperCase();
  const isValid = /^[A-Z]$/.test(physicalChar);
  if (isValid) {
    currentEditingInput.value = physicalChar;
  } else {
    showMessage('Only English letters A–Z are allowed.', true);
    currentEditingInput.select();
  };
});

function cancelEdit() {
  if (!currentEditingInput) return;
  currentEditingInput.style.opacity = '0';
  currentEditingInput.style.pointerEvents = 'none';
  currentEditingInput.disabled = true;
  currentEditingInput.tabIndex = -1;
  currentEditingInput = null;
  originalDisplayKey = null;
  messageField.style.opacity = '0';
  messageField.classList.remove('warning');
  enableInteraction();
};

function showMessage(text, isError = false) {
  messageField.textContent = text;
  messageField.style.opacity = '1';
  messageField.classList.toggle('warning', isError);
  if (isError) {
    setTimeout(() => {
      if (currentEditingInput) {
        showMessage('You are editing key labels. Press Escape to cancel. Press Enter to save.');
      } else {
        messageField.style.opacity = '0';
        messageField.classList.remove('warning');
      }
    }, 2000);
  };
};
