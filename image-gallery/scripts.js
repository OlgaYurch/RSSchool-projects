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