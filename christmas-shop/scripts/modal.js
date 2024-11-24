function modal() {
  const cards = document.querySelectorAll('.gifts-card');
  const modalWrapper = document.querySelector('.modal-wrapper');
  const closeButton = document.querySelector('.close-btn');

  cards.forEach(item => {
    item.addEventListener('click', function () {
      modalWrapper.classList.toggle('open');
      document.body.style.overflowY = 'hidden';
    });
  });

  closeButton.addEventListener('click', function () {
    modalWrapper.classList.toggle('open');
    document.body.style.overflowY = 'scroll';
  });
  window.addEventListener('click', function(event) {
    if (event.target === modalWrapper) {
      modalWrapper.classList.toggle('open');
      document.body.style.overflowY = 'scroll';
    };
  });
};


export { modal };