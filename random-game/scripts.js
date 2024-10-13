const myAudio = new Audio('./assets/audio/japan.mp3');
const playPauseBtn = document.querySelector(".play-pause");

let isPlaying = false;

playPauseBtn.addEventListener('click', () => {
  if (isPlaying) {
    playPauseBtn.src = 'assets/icons/unmuted.png';
    myAudio.pause();
  } else {
    playPauseBtn.src = 'assets/icons/muted.png';
    myAudio.play();
  }
  isPlaying = !isPlaying;
});