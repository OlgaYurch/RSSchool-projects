async function getImages() {
  const response = await fetch('https://api.unsplash.com/search/photos?query=kitten&client_id=5hT83RG11FRW_7QqZx07yQng-vmYdpZUI5IZERF-i8M');
  const images = await response.json();
  console.log(images);
}
getImages();