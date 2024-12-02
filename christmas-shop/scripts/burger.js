function burger() {
  const burgerBtn = document.querySelector('.burger-btn');
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-item');
  const navLinkDesabled = document.querySelector('.nav-item-desabled');

  burgerBtn.addEventListener('click', function() {
    header.classList.toggle('open');
  });

  navLinks.forEach(item => {
    item.addEventListener('click', function() {
      header.classList.remove('open');
    });
  });

  if (window.location.pathname === '/christmas-shop/gifts.html') {
    navLinkDesabled.addEventListener('click', function() {
      header.classList.remove('open');
    });
  };
};

export { burger };