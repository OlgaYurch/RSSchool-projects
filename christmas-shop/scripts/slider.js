function slider() {
  const sliderContainer = document.querySelector('.slider-container');
  const btnLeft = document.querySelector('.btn-left');
  const btnRight = document.querySelector('.btn-right');

  let currentPartSlider = 0;
  const visiblePartSlider = sliderContainer.clientWidth;
  const totalSlides = Math.ceil(sliderContainer.scrollWidth / visiblePartSlider);

  function clicksCount() {
    if (window.innerWidth > 768) {
      return 3;
    } else {
      return 6;
    };
  };

  function disabledBtns() {
    if (currentPartSlider === 0) {
      btnLeft.style.border = '1px solid var(--color-static-white-40)';
      btnLeft.style.pointerEvents = 'none';
    } else {
      btnLeft.style.border = '1px solid var(--color-static-white)';
      btnLeft.style.pointerEvents = 'auto';
    };

    if (currentPartSlider >= totalSlides) {
      btnRight.style.border = '1px solid var(--color-static-white-40)';
      btnRight.style.pointerEvents = 'none';
    } else {
      btnRight.style.border = '1px solid var(--color-static-white)';
      btnRight.style.pointerEvents = 'auto';
    };
  };

  function changedSlider() {
    const moveWithOneClick = visiblePartSlider / clicksCount();
    sliderContainer.style.transform = `translateX(-${currentPartSlider * moveWithOneClick}px)`;
  };

  btnRight.addEventListener('click', () => {
    if (currentPartSlider < totalSlides) {
      currentPartSlider = currentPartSlider + 1;
      changedSlider();
      disabledBtns();
    };
  });

  btnLeft.addEventListener('click', () => {
    if (currentPartSlider > 0) {
      currentPartSlider = currentPartSlider - 1;
      changedSlider();
      disabledBtns();
    };
  });

  window.addEventListener('resize', () => {
    currentPartSlider = 0;
    changedSlider();
    disabledBtns();
  });

  disabledBtns();
};


export {slider};