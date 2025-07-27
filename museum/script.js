const burgerBtn = document.querySelector('.burger');
const burgerMenu1024 = document.querySelector('.burger1024');
const menu1024Items = burgerMenu1024.querySelectorAll('.item1024');

burgerBtn.addEventListener('click', () => {
  const isOpen = burgerMenu1024.classList.contains('open');
  if (isOpen) {
    burgerMenu1024.classList.remove('open');
    burgerMenu1024.classList.add('hidden');
    burgerBtn.classList.remove('open');
    document.body.classList.remove('burger-open');
  } else {
    burgerMenu1024.classList.remove('hidden');
    burgerMenu1024.classList.add('open');
    burgerBtn.classList.add('open');
    document.body.classList.add('burger-open');
  }
});

menu1024Items.forEach(item => {
  item.addEventListener('click', () => {
    burgerMenu1024.classList.remove('open');
    burgerMenu1024.classList.add('hidden');
    burgerBtn.classList.remove('open');
    document.body.classList.remove('burger-open');
  });
});

document.addEventListener('click', event => {
  const isClickInsideMenu = burgerMenu1024.contains(event.target);
  const isClickOnButton = burgerBtn.contains(event.target);
  if (!isClickInsideMenu && !isClickOnButton) {
    burgerMenu1024.classList.remove('open');
    // burgerMenu1024.close();
    burgerMenu1024.classList.add('hidden');
    burgerBtn.classList.remove('open');
    document.body.classList.remove('burger-open');
  }
});



console.log(
  `Самооценка работы.
  Количество баллов - 58 из 160.

  1. Вёрстка соответствует макету. Ширина экрана 1024px +36/36
    - блок <header> +4/4
    - секция Welcome +4/4
    - секция Visiting +4/4
    - секция Explore +4/4
    - секция Video +4/4
    - секция Gallery +4/4
    - секция Tickets +4/4
    - секция Contacts +4/4
    - блок <footer> +4/4
 2. Вёрстка соответствует макету. Ширина экрана 768px +0/36
    - блок <header> +0/4
    - секция Welcome +0/4
    - секция Visiting +0/4
    - секция Explore +0/4
    - секция Video +0/4
    - секция Gallery +0/4
    - секция Tickets +0/4
    - секция Contacts +0/4
    - блок <footer> +0/4
3. Вёрстка соответствует макету. Ширина экрана 420px +0/36
    - блок <header> +0/4
    - секция Welcome +0/4
    - секция Visiting +0/4
    - секция Explore +0/4
    - секция Video +0/4
    - секция Gallery +0/4
    - секция Tickets +0/4
    - секция Contacts +0/4
    - блок <footer> +0/4
  4. 	Ни на одном из разрешений до 320px включительно не появляется горизонтальная полоса прокрутки +0/9
  5. Совмещается адаптивная и респонсив (резиновая) вёрстка +3/15 При изменении ширины экрана плавно изменяются размеры:
    - слайдера в секции Welcome +0/3
    - слайдера сравнения изображений в секции Explore +0/3
    - элементов в секции Video +0/3
    - галереи изображений и изображений в ней +3/3
    - карты +0/3
  6. На ширине экрана 1024рх и меньше реализовано адаптивное меню +14/18 (функционал реализован, но всерстано только меню для 1024px)
    - при нажатии на бургер-иконку меню появляется, плавно выдвигаясь слева, бургер-иконка изменяется на крестик. При нажатии на крестик меню исчезает, плавно возвращаясь назад, иконка крестика превращается в бургер-иконку +4/4
    - ссылки в меню работают, обеспечивая плавную прокрутку по якорям +4/4
    - при клике по ссылке в адаптивном меню, или при клике по любому месту сайта, кроме самого адаптивного меню, меню закрывается +4/4
    - вёрстка меню соответствует макету на всех проверяемых разрешениях +2/6
  7. Оптимизация скорости загрузки страницы +5/10 Оптимизация скорости загрузки страницы определяется при помощи сервиса https://developers.google.com/speed/pagespeed/insights/. Результат проверки скорости сайта для мобильных устройств:
    - 0 to 49 (red): Poor - не выполнено, 0 баллов
    - 50 to 89 (orange): Needs Improvement - частично выполнено +5
    - 90 to 100 (green): Good - выполнено полностью +10
`);