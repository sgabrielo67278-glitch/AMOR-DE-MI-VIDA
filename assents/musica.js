function initMusic() {
  const audio = document.getElementById("globalMusic");
  const isOn = localStorage.getItem("musicOn") === "true";

  if (isOn) {
    audio.volume = 0.6;
    audio.play().catch(() => {});
  }
}

function toggleMusic() {
  const audio = document.getElementById("globalMusic");
  const isPlaying = !audio.paused;

  if (isPlaying) {
    audio.pause();
    localStorage.setItem("musicOn", "false");
  } else {
    audio.volume = 0.6;
    audio.play();
    localStorage.setItem("musicOn", "true");
  }
}

window.addEventListener("load", initMusic);