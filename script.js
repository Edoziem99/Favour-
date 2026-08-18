const audio = document.getElementById("audioPlayer");
const mainPlay = document.getElementById("mainPlay");
const progress = document.getElementById("progress");
const currentTitle = document.getElementById("currentTitle");
const currentArtist = document.getElementById("currentArtist");
const searchInput = document.getElementById("searchInput");

let isPlaying = false;

const songs = [
  {
    title: "Midnight Dreams",
    artist: "Luna Ray",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Electric Love",
    artist: "Nova",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Golden Hour",
    artist: "Milo",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "Ocean Eyes",
    artist: "Sia Blue",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

let currentSong = 0;

function loadSong(index) {
  currentSong = index;

  const song = songs[currentSong];

  currentTitle.textContent = song.title;
  currentArtist.textContent = song.artist;

  audio.src = song.audio;
  audio.load();
}

function playSong() {
  audio.play()
    .then(() => {
      isPlaying = true;
      mainPlay.textContent = "❚❚";
    })
    .catch(() => {
      console.log("Audio could not be played.");
    });
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  mainPlay.textContent = "▶";
}

mainPlay.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  loadSong(currentSong);
  playSong();
});

document.getElementById("previousBtn").addEventListener("click", () => {
  currentSong--;

  if (currentSong < 0) {
    currentSong = songs.length - 1;
  }

  loadSong(currentSong);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progress.value = (audio.currentTime / audio.duration) * 100;

  const minutes = Math.floor(audio.currentTime / 60);
  const seconds = Math.floor(audio.currentTime % 60)
    .toString()
    .padStart(2, "0");

  progress.previousElementSibling.textContent =
    `${minutes}:${seconds}`;
});

audio.addEventListener("loadedmetadata", () => {
  const minutes = Math.floor(audio.duration / 60);

  const seconds = Math.floor(audio.duration % 60)
    .toString()
    .padStart(2, "0");

  document.getElementById("duration").textContent =
    `${minutes}:${seconds}`;
});

progress.addEventListener("input", () => {
  if (!audio.duration) return;

  audio.currentTime =
    (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", () => {
  document.getElementById("nextBtn").click();
});

document.querySelectorAll(".card-play").forEach((button, index) => {
  button.addEventListener("click", () => {
    loadSong(index);
    playSong();
  });
});

document.querySelectorAll(".like-btn").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("liked");

    if (button.classList.contains("liked")) {
      button.textContent = "♥";
    } else {
      button.textContent = "♡";
    }
  });
});

document.querySelectorAll(".playlist-play").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent = "❚❚";

    setTimeout(() => {
      button.textContent = "▶";
    }, 1000);
  });
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => {
      nav.classList.remove("active");
    });

    item.classList.add("active");
  });
});

document.getElementById("exploreBtn").addEventListener("click", () => {
  document.querySelector(".section").scrollIntoView({
    behavior: "smooth"
  });
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  document.querySelectorAll(".music-card").forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const artist = card.dataset.artist.toLowerCase();

    if (
      title.includes(query) ||
      artist.includes(query)
    ) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});

document.getElementById("shuffleBtn").addEventListener("click", () => {
  const randomSong = Math.floor(Math.random() * songs.length);

  loadSong(randomSong);
  playSong();
});

document.getElementById("repeatBtn").addEventListener("click", () => {
  audio.currentTime = 0;
  playSong();
});

loadSong(0);