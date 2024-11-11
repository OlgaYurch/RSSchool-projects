import giftsList from "./gifrtslist.js";

function createCards(giftsList) {
  const cardsContainer = document.querySelector('.gifts-page-cards');

  giftsList.forEach(item => {
    const giftsCard = document.createElement('div');
    giftsCard.className = 'gifts-card';

    const giftsCardImg = document.createElement('img');
    giftsCardImg.className = 'gifts-card-img';
    giftsCardImg.src = item.img;
    giftsCardImg.alt = 'Category Icon';

    const giftsContent = document.createElement('div');
    giftsContent.className = 'gifts-card-text';

    const giftsCategory = document.createElement('h4');
    giftsCategory.textContent = item.category;
    giftsCategory.classList.add('header-all', 'h4');
    if (item.category === 'For Work') {
      giftsCategory.classList.add('h4-purple');
    } else if (item.category === 'For Health') {
      giftsCategory.classList.add('h4-green');
    } else {
      giftsCategory.classList.add('h4-pink');
    };

    const giftsName = document.createElement('h3');
    giftsName.textContent = item.name;
    giftsName.classList.add('header-all', 'h3', 'gifts-text');

    giftsCard.appendChild(giftsCardImg);
    giftsCard.appendChild(giftsContent);
    giftsContent.appendChild(giftsCategory);
    giftsContent.appendChild(giftsName);
    cardsContainer.appendChild(giftsCard);
  });
}

createCards(giftsList);