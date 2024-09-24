const imagesGallery = document.querySelector('.images-gallery');

async function getImages() {
  const response = await fetch('https://api.unsplash.com/search/photos?query=kitten&per_page=20&client_id=5hT83RG11FRW_7QqZx07yQng-vmYdpZUI5IZERF-i8M');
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

  console.log(images);
};
getImages();