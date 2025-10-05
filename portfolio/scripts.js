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
CrossCheck Criteria (160/160 points)

1. The layout of the page sections matches the design at a screen width of 1440px and above: +40
  - header: +4
  - Hero section: +4
  - About section: +4
  - Portfolio section: +4
  - Price section: +4
  - FAQ section: +4
  - footer: +4
  - When scaling the browser page (<100%) or increasing the page width (>1440px), the layout of the page (except slider's content) is centered rather than shifted to the side and not stretched across the entire width: +6
  - The background sections' color stretches across the entire width of the screen: +6

  2. The layout of the page sections matches the design at a screen width of 768px: +28
  - header: +4
  - Hero section: +4
  - About section: +4
  - Portfolio section: +4
  - Price section: +4
  - FAQ section: +4
  - footer: +4

  3. The layout of the page sections matches the design at a screen width of 380px: +28
  - header: +4
  - Hero section: +4
  - About section: +4
  - Portfolio section: +4
  - Price section: +4
  - FAQ section: +4
  - footer: +4

  4. At any width between 1440px and 380px, no horizontal scrollbar appears. All page content displays exactly as intended by the design — nothing is cropped, removed, or shifted: +12 (no horizontal scroll bar between 1440px and 768px widths: +6; no horizontal scroll bar between 768px and 380px widths: +6)

  5. During smooth resizing of the browser window from 1440px to 380px, the layout occupies the full width of the window (including specified margins), elements adjust their sizes and positions appropriately without full scaling, no elements overlap, and images maintain their correct aspect ratios: +8

  6. At screen widths of 768px, the menu and navigation links in <header> are concealed, and a burger menu icon is displayed: +4 (activation of the burger menu icon is not evaluated at this stage)

  7. Interactivity: +26
  - Smooth scrolling with anchor links: +4
  - Interactivity of the links and buttons is implemented according to the Figma layout. Interactivity includes not only changing cursor's appearance, for example, using the cursor: pointer property, but also the use of other visual effects, such as changing the background color or font color, following the Styleguide in the Figma layout. If the interactivity is not specified in the Styleguide, cursor: pointer property is enough: +4
  - Each Package-card in the Packages & Pricing section is interactive (color for border and button) when hovering over any area of the card: +6
  - Each accordion's header in the FAQ section is interactive (color for name and "plus" sign) when hovering over any area of the header, except content of this accordion: +6 (Note: Opening/closing of accordion sections is not evaluated at this stage.)
  - Mandatory requirement for interactivity: smooth change in the appearance of an element on hover, without affecting adjacent elements: +2
  - Hover effects are active on desktop devices (as per the Desktop device type in DevTools) and are disabled for mobile devices (as per the Mobile device type in DevTools): +4

  8. Checking validation of the page: +14
  - The layout for the page is validated and error-free according to the W3C Validator (https://validator.w3.org/): +6 (Valid markup of checked page corresponds to the message "Document checking completed. No errors or warnings to show." In this case, you assigns the full points for the checked page (+6); If there are warnings but no errors, you assigns half of the points (+3) for the checked page)
  - Favicon is added to the page: +4
  - Only one <h1> on the page: +4
`;

console.log(message);