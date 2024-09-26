const imagesGallery = document.querySelector('.images-gallery');
const startImages = ['kitten', 'car', 'winter', 'petty', 'sunset'];

let apiUrl = `https://api.unsplash.com/search/photos?query=${startImages[Math.floor(Math.random() * startImages.length)]}&per_page=20&client_id=5hT83RG11FRW_7QqZx07yQng-vmYdpZUI5IZERF-i8M`;

async function getImages() {
  const response = await fetch(apiUrl);
  const images = await response.json();
  for (let i = 0; i < images.results.length; i = i + 1) {
    let link = images.results[i].urls.regular;
    let description = images.results[i].alt_description;
    const image = document.createElement('img');
    image.classList.add('img-item');
    image.src = `${link}`;
    image.alt = `${description}`;
    imagesGallery.append(image);
    };
};
getImages();

const searchInput = document.querySelector('.search-input');

searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    if (searchInput.value.trim() !== '') {
      imagesGallery.replaceChildren();
      apiUrl = `https://api.unsplash.com/search/photos?query=${searchInput.value}&per_page=20&client_id=5hT83RG11FRW_7QqZx07yQng-vmYdpZUI5IZERF-i8M`;
      getImages();
    } else {
      alert('Please, enter your search query');
    };
  };
});

const searchImg = document.querySelector('.search-img');

searchImg.addEventListener('click', () => {
  if (searchInput.value.trim() !== '') {
    imagesGallery.replaceChildren();
    apiUrl = `https://api.unsplash.com/search/photos?query=${searchInput.value}&per_page=20&client_id=5hT83RG11FRW_7QqZx07yQng-vmYdpZUI5IZERF-i8M`;
    getImages();
  } else {
    alert('Please, enter your search query');
  };
});

const message = `
Самооценка 60 из 60 баллов (+ 10 баллов дополнительный функционал)

1. Вёрстка +10
  - на странице есть несколько фото и строка поиска +5
  - в футере приложения есть ссылка на гитхаб автора приложения, год создания приложения, логотип курса со ссылкой на курс +5
2. При загрузке приложения на странице отображаются полученные от API изображения +10
3. Если в поле поиска ввести слово и отправить поисковый запрос, на странице отобразятся изображения соответствующей тематики, если такие данные предоставляет API +10
4. Поиск +30
  - при открытии приложения курсор находится в поле ввода +5
  - есть placeholder +5
  - автозаполнение поля ввода отключено (нет выпадающего списка с предыдущими запросами) +5
  - поисковый запрос можно отправить нажатием клавиши Enter +5
  - после отправки поискового запроса и отображения результатов поиска, поисковый запрос продолжает отображаться в поле ввода +5
  - в поле ввода есть крестик, при клике по которому поисковый запрос из поля ввода удаляется и отображается placeholder +5
5. Очень высокое качество оформления приложения и/или дополнительный, не предусмотренный в задании функционал, улучшающий качество приложения +10
Реализовано отображение случайного набора картинок при перезагрузке страницы, а также реализована смена border (radius и color) при наведении на изображение`;

console.log(message);