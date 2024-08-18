// Console Text Messenge
let textMess = `
  Самооценка Shelter Part 3
  100 из 100 баллов

  1. .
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
document.querySelector('#nav, #nav-list').addEventListener('click', function () {
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});

/* с body не работает ничего + разобраться + решить вопрос со скролом горизонтальным (когда не open)
document.querySelector('.nav').addEventListener('click', event => {
  event._isClickWithInMenu = true;
});*/
/*document.body.addEventListener('click', event => {
  if (event._isClickWithInMenu) return;
  document.querySelector('.nav').classList.toggle('open');
  document.querySelector('.burger-btn').classList.toggle('open');
});*/