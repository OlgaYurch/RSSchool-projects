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
  
};

export {createGameFild};