// Console Text Messenge
let textMess = `
  Самооценка Shelter Part 3
  18 из 110 баллов

  1. Реализация burger menu на обеих страницах: +18 из 26
    + при ширине страницы меньше 768рх панель навигации скрывается, появляется бургер-иконка: +2
    + при нажатии на бургер-иконку, справа плавно появляется адаптивное меню шириной 320px, бургер-иконка плавно поворачивается на 90 градусов: +4
    + высота адаптивного меню занимает всю высоту экрана: +2
    + при повторном нажатии на бургер-иконку или на свободное от бургер-меню пространство адаптивное меню плавно скрывается уезжая за правую часть экрана, бургер-иконка плавно поворачивается на 90 градусов обратно: +2 из 4
    + бургер-иконка создана при помощи html+css, без использования изображений: +2
    + ссылки в адаптивном меню работают, обеспечивая плавную прокрутку по якорям, сохраняются заданные на первом этапе выполнения задания требования интерактивности элементов меню: +2
    + при клике по любой ссылке (интерактивной или неинтерактивной) в меню адаптивное меню плавно скрывается вправо, бургер-иконка поворачивается на 90 градусов обратно: +2
    + расположение и размеры элементов в бургер-меню соответствует макету (центрирование по вертикали и горизонтали элементов меню, расположение иконки): +2
    - область, свободная от бургер-меню, затемняется: +0 из 2
    - страница под бургер-меню не прокручивается: +0 из 4
  2. .
  7. :
    -нет ;
    -нет ;
  `;
console.log(textMess);

// Burger Menu
document.querySelector('#burger-btn').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});
document.querySelector('.nav-item').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});
/* такой код не работает - includes is not a function
document.addEventListener('click', (event) => {
  const block = document.querySelector('#nav');
  if (!event.includes(block)) {
    document.querySelector('.nav').classList.remove('open');
    document.querySelector('.burger-btn').classList.toggle('open');
  }
});*/

//Modal Window - Main
document.querySelectorAll('.slider-card').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.modal-window').classList.toggle('open');
  });
});
document.querySelector('.modal-btn').addEventListener('click', function () {
  document.querySelector('.modal-window').classList.toggle('open');
});

//Modal Window - Pets
/*document.querySelectorAll('.slider-card-pets').forEach((element) => {
  element.addEventListener('click', function () {
    document.querySelector('.modal-window').classList.toggle('open');
  });
});
document.querySelector('.modal-btn').addEventListener('click', function () {
  document.querySelector('.modal-window').classList.toggle('open');
});*/