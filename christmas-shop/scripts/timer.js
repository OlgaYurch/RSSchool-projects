function timer() {
  const days = document.querySelector('.js-days');
  const hours = document.querySelector('.js-hours');
  const minutes = document.querySelector('.js-minutes');
  const seconds = document.querySelector('.js-seconds');

  let currentYear = 2024;

  function timeCounter() {
    let dataEnd = new Date(Date.UTC(currentYear, 0, 1, 0, 0, 0));
    let dataStart = new Date();
    let difference = dataEnd - dataStart;

    if (difference <= 0) {
      currentYear = currentYear + 1;
    }

    days.textContent = Math.floor(difference / 1000 / 60 / 60 / 24);
    hours.textContent = Math.floor(difference / 1000 / 60 / 60) % 24;
    minutes.textContent = Math.floor(difference / 1000 / 60) % 60;
    seconds.textContent = Math.floor(difference / 1000) % 60;
  };

  setInterval(timeCounter, 1000);
};

export {timer};