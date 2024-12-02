import giftslist from "./giftslist.js";

function selectCards(category) {
  const giftCards = document.querySelectorAll('.gifts-card');

  giftCards.forEach(item => {
    const giftCardName = item.querySelector('.gifts-card-text h3').textContent;
    const giftsGroup = giftslist.find(gift => gift.name === giftCardName);

    if (category === 'All' || (giftsGroup && giftsGroup.category === category)) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    };
  });
};

const radioInputs = document.querySelectorAll('input[name="radio"]');
radioInputs.forEach(radio => {
  radio.addEventListener('change', () => {
    selectCards(radio.value);
  });
});

export {selectCards};