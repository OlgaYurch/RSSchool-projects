const playList = [
  {
    singer: "Beyonce",
    cover: "./assets/images/lemonade.png",
    song: "Don't Hurt Yourself",
    track: "./assets/audio/beyonce.mp3",
  },
  {
    singer: "Dua Lipa",
    cover: "./assets/images/dontstartnow.png",
    song: "Don't Start Now",
    track: "./assets/audio/dontstartnow.mp3",
  },
  {
    singer: "Sting",
    cover: "./assets/images/sting.png",
    song: "Shape Of My Heart",
    track: "./assets/audio/shapeofmyheart.mp3",
  }
];

const forward = document.querySelector('.next-btn');
const backward = document.querySelector('.prev-btn');
const singerName = document.querySelector('.singer');
const audioTrack = document.querySelector('.audio');
const songName = document.querySelector('.song');
const coverImg = document.querySelector('.cover-container');


function findIndexByObject(key, value) {
  return playList.findIndex(object => object[key] === value);
};

let playListIndex = findIndexByObject('song', songName.textContent);

forward.addEventListener('click', function () {
  playListIndex ++;
  if (playListIndex > (playList.length - 1)) {
    playListIndex = 0;
  }
  audioTrack.src = `${playList[playListIndex].track}`;
  singerName.textContent = `${playList[playListIndex].singer}`;
  songName.innerHTML = `${playList[playListIndex].song}`;
  coverImg.style.backgroundImage = `url('${playList[playListIndex].cover}')`;
  document.body.style.backgroundImage = `url('${playList[playListIndex].cover}')`;

  audioTrack.play();
});

backward.addEventListener('click', function () {
  playListIndex --;
  if (playListIndex < 0) {
    playListIndex = playList.length - 1;
  }
  audioTrack.src = `${playList[playListIndex].track}`;
  singerName.textContent = `${playList[playListIndex].singer}`;
  songName.innerHTML = `${playList[playListIndex].song}`;
  coverImg.style.backgroundImage = `url('${playList[playListIndex].cover}')`;
  document.body.style.backgroundImage = `url('${playList[playListIndex].cover}')`;

  audioTrack.play();
});