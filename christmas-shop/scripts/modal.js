import { newElement } from "./cardscreate.js";
import giftslist from "./giftslist.js";


function modal() {
  const cards = document.querySelectorAll('.gifts-card');

  cards.forEach(element => {
    element.addEventListener('click', function () {
      const giftName = this.querySelector('.gifts-card-text h3').textContent;
      const giftIndex = giftslist.find(item => item.name === giftName);

      const modalWrapper = newElement('div', 'modal-wrapper', {});
      const modalWindow = newElement('div', 'modal', {});
      const closeBtn = newElement('div', 'close-btn', {});
        const closeBtnLine1 = newElement('span', 'close-btn-line', {});
        const closeBtnLine2 = newElement('span', 'close-btn-line', {});
      const modalImg = newElement('img', 'modal-img', {src: `${giftIndex.img}`, alt: 'Categoty Icon'});
      const modalContent = newElement('div', 'modal-content', {});
      const modalTitles = newElement('div', 'modal-content-block modal-titles', {});
      const modalGiftCategory = newElement('h4', 'header-all h4', {}, `${giftIndex.category}`);
        if (giftIndex.category === 'For Work') {
          modalGiftCategory.classList.add('h4-purple');
        } else if (giftIndex.category === 'For Health') {
          modalGiftCategory.classList.add('h4-green');
        } else {
          modalGiftCategory.classList.add('h4-pink');
        };
      const modalGiftName = newElement('h3', 'header-all h3', {}, `${giftIndex.name}`);
      const modalDescription = newElement('p', 'paragraph', {}, `${giftIndex.description}`);
      const modalSuperpower = newElement('div', 'modal-content-block modal-superpower', {});
      const superpowerHeader = newElement('div', 'header-all h4', {}, 'Adds superpowers to:');
      const superpowerList = newElement('div', 'superpower-list', {});

      for (let power in giftIndex.superpowers) {
        let powerItem = giftIndex.superpowers[power];
        const superpowerItem = newElement('div', 'superpower-item', {});
        const superpowerName = newElement('p', 'paragraph', {}, `${power.charAt(0).toUpperCase() + power.slice(1)}`);
        const superpowerScore = newElement('div', 'superpower-score', {});
        const scoreCount = newElement('p', 'paragraph', {}, `${powerItem}`);
        const scoreGraph = newElement('div', 'superpower-graph', {});

        for (let i = 0; i < 5; i++) {
          const scoreGraphImg = newElement('img', 'graph', {src: './assets/icons/snowflake.webp', alt: 'Score Graph'});
          if (i >= Number(powerItem.charAt(1))) {
            scoreGraphImg.classList.add('graph-transparent');
          }
          scoreGraph.append(scoreGraphImg);
        };

        superpowerItem.append(superpowerName, superpowerScore);
        superpowerScore.append(scoreCount, scoreGraph);
        superpowerList.append(superpowerItem);
      };

      document.body.append(modalWrapper);
      modalWrapper.append(modalWindow);
      modalWindow.append(closeBtn);
      closeBtn.append(closeBtnLine1, closeBtnLine2);
      modalWindow.append(modalImg, modalContent);
      modalContent.append(modalTitles, modalSuperpower);
      modalTitles.append(modalGiftCategory, modalGiftName, modalDescription);
      modalSuperpower.append(superpowerHeader, superpowerList);

      closeBtn.addEventListener('click', function () {
        modalWrapper.classList.remove('open');
        document.body.style.overflowY = 'scroll';
      });

      modalWrapper.classList.toggle('open');
      document.body.style.overflowY = 'hidden';

      window.addEventListener('click', function(event) {
        if (event.target === modalWrapper) {
          modalWrapper.classList.remove('open');
          document.body.style.overflowY = 'scroll';
        };
      });
    });
  });
};


export { modal };