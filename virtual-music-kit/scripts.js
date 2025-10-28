const pianoKeys = [
  { label: 'C', note: 'C4', key: 'A', keyColor: 'white' },
  { label: 'C-sharp or D-flat', note: 'C#4', key: 'Q', keyColor: 'black' },
  { label: 'D', note: 'D4', key: 'S', keyColor: 'white' },
  { label: 'D-sharp or E-flat', note: 'D#4', key: 'W', keyColor: 'black' },
  { label: 'E', note: 'E4', key: 'D', keyColor: 'white' },
  { label: 'F', note: 'F4', key: 'F', keyColor: 'white' },
  { label: 'F-sharp or G-flat', note: 'F#4', key: 'E', keyColor: 'black' },
  { label: 'G', note: 'G4', key: 'G', keyColor: 'white' },
  { label: 'G-sharp or A-flat', note: 'G#4', key: 'R', keyColor: 'black' },
  { label: 'A', note: 'A4', key: 'H', keyColor: 'white' },
  { label: 'A-sharp or B-flat', note: 'A#4', key: 'T', keyColor: 'black' },
  { label: 'B', note: 'B4', key: 'J', keyColor: 'white' },
  { label: 'C', note: 'C5', key: 'K', keyColor: 'white' },
  { label: 'C-sharp or D-flat', note: 'C#5', key: 'Y', keyColor: 'black' },
  { label: 'D', note: 'D5', key: 'L', keyColor: 'white' },
  { label: 'D-sharp or E-flat', note: 'D#5', key: 'U', keyColor: 'black' },
  { label: 'E', note: 'E5', key: 'P', keyColor: 'white' }
];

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
  const musicInputField = newElement('input', 'music-input-field', {
    type: 'text',
    id: 'music-field',
    maxlength: '34',
    'aria-label': 'Field for entering letters to play music',
    title: 'You can only enter the letters indicated on the keys'
  });
  const keysSection = newElement('section', 'keys-section', {'aria-label': 'Piano keys'});
  pianoKeys.forEach(({ label, note, key, keyColor }) => {
    const button = newElement('button', `key ${keyColor}`, {
      type: 'button',
      role: 'radio',
      'aria-label': label,
      'aria-checked': 'false',
      dataset: {
        note: note,
        key: key
      }
    }, key);
    keysSection.append(button);
  });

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

  document.body.prepend(appContainer);
  appContainer.append(header, main, footer);
  header.append(appTitle);
  main.append(controlsSection, keysSection);
  controlsSection.append(labelToMusicInputField, musicInputField);
  footer.append(schoolLogo, appCreationYear, usernameCreatorLogo);
};

createApp();