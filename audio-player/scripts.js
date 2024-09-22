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

const message = `
Самооценка Audio Player
  60 из 60 баллов

  1. Вёрстка +10
    + вёрстка аудиоплеера: есть кнопка Play/Pause, кнопки "Вперёд" и "Назад", прогресс-бар, отображается название и автор трека +5
    + в футере приложения есть ссылка на гитхаб автора приложения, год создания приложения, логотип курса со ссылкой на курс +5
  2. Кнопка Play/Pause +10
    + есть кнопка Play/Pause, при клике по которой можно запустить или остановить проигрывание аудиотрека +5
    + внешний вид и функционал кнопки Play/Pause изменяется в зависимости от того, проигрывается ли в данный момент аудиотрек +5
  3. При кликах по кнопкам "Вперёд" и "Назад" переключается проигрываемый аудиотрек. Аудиотреки пролистываются по кругу - после последнего идёт первый +10
  4. При смене аудиотрека меняется изображение - обложка аудиотрека +10
  5. Прогресс-бар отображает прогресс проигрывания текущего аудиотрека. При перемещении ползунка вручную меняется текущее время проигрывания аудиотрека +10
  6. Отображается продолжительность аудиотрека и его текущее время проигрывания +10
  7 - Не реализовывала - Очень высокое качество оформления приложения и/или дополнительный не предусмотренный в задании функционал, улучшающий качество приложения +10
`;
console.log(message);