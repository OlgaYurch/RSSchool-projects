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


function shuffleGiftCards(giftsList) {
  const cardsNewOrder = [];

  giftsList.forEach(item => {
    let randomIndex = Math.floor(Math.random() * cardsNewOrder.length);
    cardsNewOrder.splice(randomIndex, 0, item);
  });
  return cardsNewOrder;
};


function createCards(giftsList, count) {
  const cardsContainer = document.querySelector('.gifts-cards');
  const cardsRandomOrder = shuffleGiftCards(giftsList).slice(0, count);

  cardsRandomOrder.forEach(item => {
    const giftsCard = newElement('div', 'gifts-card', {});

    const giftsCardImg = newElement('img', 'gifts-card-img', {src: `${item.img}`, alt: 'Categoty Icon'});

    const giftsContent = newElement('div', 'gifts-card-text', {});

    const giftsCategory = newElement('h4', 'header-all h4', {}, `${item.category}`);
    if (item.category === 'For Work') {
      giftsCategory.classList.add('h4-purple');
    } else if (item.category === 'For Health') {
      giftsCategory.classList.add('h4-green');
    } else {
      giftsCategory.classList.add('h4-pink');
    };

    const giftsName = newElement('h3', 'header-all h3 gifts-text', {}, `${item.name}`);

    giftsCard.prepend(giftsCardImg);
    giftsCard.append(giftsContent);
    giftsContent.prepend(giftsCategory);
    giftsContent.append(giftsName);
    cardsContainer.append(giftsCard);
  });
};

export {createCards};
export {newElement};