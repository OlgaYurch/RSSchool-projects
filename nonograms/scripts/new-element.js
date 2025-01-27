function newElement(tag, className, attributes = {}, textContent = '') {
  const element = document.createElement(tag);
  if(className) {
    element.className = className;
  };
  if (attributes && Object.keys(attributes).length > 0) {
    for(const key in attributes) {
      if(attributes.hasOwnProperty(key)) {
        element.setAttribute(key, attributes(key));
      };
    };
  };
  if(textContent) {
    element.textContent = textContent;
  };
  return element;
};
newElement();

export {newElement};