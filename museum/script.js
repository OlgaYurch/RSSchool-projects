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
  Количество баллов - 159 из 160.

  1. Вёрстка валидная +10/10
  2. Вёрстка семантическая. В коде страницы присутствуют следующие элементы (указано минимальное количество, может быть больше. Исключение - заголовок <h1>) +44/44
    - <header>, <main>, <footer> +4/4
    - семь элементов <section> (по количеству секций) +4/4
    - только один заголовок <h1> +4/4
    - семь заголовков <h2> (по количеству секций) +4/4
    - шесть заголовков <h3> (по количеству карточек) +4/4
    - два элемента <nav> (основная и вспомогательная панель навигации) +4/4
    - три списка ul > li > a (основная и вспомогательная панель навигации, ссылки на соцсети) +4/4
    - шесть кнопок button +4/4
    - три тега input type="radio" (в секции Tickets) +4/4
    - два тега input type="number"(в секции Tickets) +4/4
    - для всех элементов <img> указан обязательный атрибут alt +4/4
  3. Вёрстка соответствует макету +44/45
    - блок <header> +5/5
    - секция Welcome +5/5
    - секция Visiting +5/5
    - секция Explore +5/5
    - секция Video +4/5
    - секция Gallery +5/5
    - секция Tickets +5/5
    - секция Contacts +5/5
    - блок <footer> +5/5
  4. Требования к css +31/31
    - добавлен favicon +5/5
    - для построения сетки используются флексы или гриды +2/2
    - при уменьшении масштаба страницы браузера вёрстка размещается по центру, а не сдвигается в сторону +4/4
    - фоновый цвет каждого блока и секции тянется на всю ширину страницы +4/4
    - иконки добавлены в формате .svg. SVG может быть добавлен любым способом +4/4
    - расстояние между буквами, там, где это требуется по макету, регулируется css-свойством letter-spacing +2/2
    - переключаются радиокнопки в блоке Tickets, одновременно может быть выбрана только одна кнопка +4/4
    - в блоке Contacts правильно указанны ссылки на почту mailto и на телефон tel +2/2
    - в футере добавлены ссылки на соцсети. Круглая граница вокруг иконок соцсетей выполнена при помощи css +4/4
  5. Интерактивность, реализуемая через css +30/30
    - плавная прокрутка по якорям +6/6
    - параллакс +10/10
    - изменение стиля интерактивных элементов при наведении и клике +14/14
      -- интерактивность включает в себя не только изменение внешнего вида курсора, но и другие визуальные эффекты +4/4
      -- обязательное требование к интерактивности: плавное изменение внешнего вида элемента при наведении и клике не влияющее на соседние элементы +2/2
      -- интерактивность при наведении карточек в секции Visiting предусматривает плавное растягивание подчёркивания заголовка карточки на всю ширину карточки +4/4
      -- интерактивность при наведении иконок социальных сетей в футере предусматривает изменение цвета иконки и круглой границы вокруг иконки на золотистый +4/4
`);