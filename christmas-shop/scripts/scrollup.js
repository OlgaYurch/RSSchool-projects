function scrollPage() {
  const btnUp = document.querySelector('.btn-up');

  if (window.innerWidth <= 768) {
    if (document.documentElement.scrollTop > 300) {
      btnUp.style.opacity = 1;
      btnUp.style.zIndex = 10;
    } else {
      btnUp.style.opacity = 0;
    };
  } else {
    btnUp.style.opacity = 0;
  };

  window.addEventListener('scroll', scrollPage);
  window.addEventListener('resize', scrollPage);

  btnUp.addEventListener('click', () => {
    window.scrollTo({top: 0});
  });
};
scrollPage();

export {scrollPage};
