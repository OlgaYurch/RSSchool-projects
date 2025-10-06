const burgerBtn = document.querySelector('.burger-btn');
const navLinks = document.querySelectorAll('.nav-link');
burgerBtn.addEventListener('click', () => {
  document.body.classList.toggle('nav-open');
});
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });
});

const bookCards = document.querySelectorAll('.js-book-btn');
const modalWindow = document.querySelector('.modal-window');
const modalContent = document.querySelector('.modal-content');
const footerFormBlock = document.querySelector('.footer-form-block');
const closeModalBtn = document.querySelector('.modal-close-btn');
bookCards.forEach((book) => {
  book.addEventListener('click', () => {
    modalContent.innerHTML = '';
    const clonedFooterForm = footerFormBlock.cloneNode(true);
    modalContent.appendChild(clonedFooterForm);
    modalWindow.showModal();
    document.body.classList.add('modal-open');
  });
});
closeModalBtn.addEventListener('click', () => {
  modalWindow.close();
  document.body.classList.remove('modal-open');
});
modalWindow.addEventListener('click', (event) => {
  if (event.target === modalWindow) {
    modalWindow.close();
    document.body.classList.remove('modal-open');
  };
});

const faqItems = document.querySelectorAll('.qa-item');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      sessionStorage.setItem('openFaqId', item.dataset.id);
    };
    const anyOpen = [...faqItems].some(faq => faq.open);
    if (!anyOpen) {
      sessionStorage.removeItem('openFaqId');
    };
  });
});
window.addEventListener('DOMContentLoaded', () => {
  const savedId = sessionStorage.getItem('openFaqId');
  faqItems.forEach((item) => {
    const currentId = item.dataset.id;
    if (savedId) {
      if (currentId === savedId) {
        item.open = true;
      } else {
        item.open = false;
      }
    } else {
       if (currentId === 'faq1') {
        item.open = true;
       } else {
        item.open = false;
       };
    };
  });
});


const message = `
CrossCheck Criteria (90/130 points)

1. Implementation of the burger menu: +40/40
  - At 768px and below, the navigation panel hides, and a burger icon appears: +4
  - The burger icon is created using HTML and CSS without the use of images/svg: +4
  - When clicking the burger icon, the burger menu slides out from the right, and the burger icon smoothly transforms into a cross: +4
  - The burger menu occupies the entire available screen area below the header block: +4
  - The placement and sizes of elements in the burger menu correspond to the layout (horizontal and vertical centering of menu items): +4
  - When clicking the cross, the burger menu smoothly hides, moving to the right of the screen, and the cross smoothly transforms into a burger icon: +4
  - When clicking on any link in the menu, the burger menu smoothly hides to the right, and the cross smoothly transforms into a burger icon: +4
  - Links scroll smoothly to their anchor points: +4
  - The page behind the open menu does not scroll. After closing the menu, scrolling works again: +4
  - Above 768px, both the burger icon and menu are hidden, and the standard navigation panel is shown: +4

2. Implementation of the Slider: +0/40
  - By default, the slider track must be horizontally centered on the page: +4
  - On desktop, slider scrolling is activated by hovering the cursor over the left or right area: +8
  - On desktop, the active area for scrolling the slider is ~30% of the screen width on each side: +8
  - On desktop, the remaining area in the center is inactive: +4
  - On mobile, the slider is scrolled by swiping with a finger: +8
  - The slider's end positions are aligned with the page content on either side. Scrolling is locked beyond these points: +8

3. Implementation of the accordions in the FAQ section: +24/24
  - By default, the first accordion is open: +4
  - You can open or close the accordion by clicking anywhere on its header: +4
  - Only one accordion can be open at a time (opening a new one closes the previous): +8
  - Accordion state persists after page reload: +8

4. Implementation of the modals: +22/22
  - A modal opens when you click any "BOOK NOW" button in the cards within the Packages & Pricing section: +6
  - The part of the page outside the Modal is darkened: +4
  - When the Modal is open, the vertical scroll of the page becomes inactive; when closed, it becomes active again: +4
  - Clicking both outside the modal and on the close button closes it: +4
  - The Modal is centered on both axes, sizes of modal elements and their layout match the design: +4

5. Implementation of the scroll down button: +4/4
  - When the button is clicked, the page scrolls to About section: +4
`;

console.log(message);