const songs = [
  { name: "Song 1", path: "songs/song1.mp3" },
  { name: "Song 2", path: "songs/song2.mp3" },
  { name: "Song 3", path: "songs/song3.mp3" }
];

let currentIndex = 0;
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const currentTrack = document.getElementById('current-track');
const volumeSlider = document.getElementById('volume');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

function loadTrack(index) {
  audio.src = songs[index].path;
  currentTrack.textContent = `Track: ${songs[index].name}`;
  audio.load();
}

function playTrack() {
  audio.play();
}

function pauseTrack() {
  audio.pause();
}

function nextTrack() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadTrack(currentIndex);
  playTrack();
}

function prevTrack() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadTrack(currentIndex);
  playTrack();
}

playBtn.addEventListener('click', playTrack);
pauseBtn.addEventListener('click', pauseTrack);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

volumeSlider.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

audio.addEventListener('timeupdate', () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progress.value = progressPercent || 0;

  const currentMinutes = Math.floor(audio.currentTime / 60);
  const currentSeconds = Math.floor(audio.currentTime % 60).toString().padStart(2,'0');
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;

  const durationMinutes = Math.floor(audio.duration / 60) || 0;
  const durationSeconds = Math.floor(audio.duration % 60).toString().padStart(2,'0');
  durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
});

progress.addEventListener('input', (e) => {
  const seekTime = (e.target.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

// Load first track
loadTrack(currentIndex);
