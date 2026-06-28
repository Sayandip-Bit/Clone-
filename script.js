// ============================================
// Streamflix Clone — script.js
// Using picsum.photos for free dummy images
// ============================================


// ---- movie data ----
// Each movie now has an "img" (card thumbnail) and "heroImg" (big banner)
// We use picsum.photos which gives random nature/cinematic style photos for free
// Format: https://picsum.photos/seed/ANYTHING/WIDTH/HEIGHT
// The "seed" word keeps the same image every time so each movie always looks the same

const movies = [
  {
    id: 1,
    title: "Neon Requiem",
    genre: "Sci-Fi, Thriller",
    year: 2024, age: "18+", match: 97,
    // card thumbnail (landscape 300x170)
    img: "https://picsum.photos/seed/neonreq/300/170",
    // big hero banner for modal (820x340)
    heroImg: "https://picsum.photos/seed/neonreq/820/340",
    progress: null,
    desc: "A hacker uncovers a government mind-control program buried inside a viral music track."
  },
  {
    id: 2,
    title: "Iron Hollow",
    genre: "Action, Drama",
    year: 2023, age: "16+", match: 92,
    img: "https://picsum.photos/seed/ironhollow/300/170",
    heroImg: "https://picsum.photos/seed/ironhollow/820/340",
    progress: null,
    desc: "A disgraced soldier returns to her hometown to find it overrun by a private military."
  },
  {
    id: 3,
    title: "The Pale Archive",
    genre: "Mystery, Horror",
    year: 2024, age: "18+", match: 89,
    img: "https://picsum.photos/seed/palearchive/300/170",
    heroImg: "https://picsum.photos/seed/palearchive/820/340",
    progress: null,
    desc: "An archivist finds photographs of events that haven't happened yet."
  },
  {
    id: 4,
    title: "Saltwater",
    genre: "Drama, Romance",
    year: 2022, age: "15+", match: 94,
    img: "https://picsum.photos/seed/saltwater4/300/170",
    heroImg: "https://picsum.photos/seed/saltwater4/820/340",
    progress: null,
    desc: "Two marine biologists fall in love while racing to save a dying coral reef."
  },
  {
    id: 5,
    title: "Blaze Protocol",
    genre: "Action, Spy",
    year: 2023, age: "16+", match: 88,
    img: "https://picsum.photos/seed/blazeproto/300/170",
    heroImg: "https://picsum.photos/seed/blazeproto/820/340",
    progress: null,
    desc: "A rogue intelligence operative must defuse a war between three nuclear powers."
  },
  {
    id: 6,
    title: "Cold Epoch",
    genre: "Sci-Fi, Drama",
    year: 2024, age: "18+", match: 95,
    img: "https://picsum.photos/seed/coldepoch/300/170",
    heroImg: "https://picsum.photos/seed/coldepoch/820/340",
    progress: null,
    desc: "On a dying Earth, one family builds the last seed vault — and fights to protect it."
  },
  {
    id: 7,
    title: "Limelight",
    genre: "Comedy, Drama",
    year: 2023, age: "12+", match: 91,
    img: "https://picsum.photos/seed/limelightx/300/170",
    heroImg: "https://picsum.photos/seed/limelightx/820/340",
    progress: null,
    desc: "A washed-up comedian discovers her teenage daughter has gone viral overnight."
  },
  {
    id: 8,
    title: "Fractured Noon",
    genre: "Thriller, Crime",
    year: 2022, age: "18+", match: 86,
    img: "https://picsum.photos/seed/fracnoon/300/170",
    heroImg: "https://picsum.photos/seed/fracnoon/820/340",
    progress: null,
    desc: "A small-town detective untangles a decades-old conspiracy hidden in plain sight."
  },
  {
    id: 9,
    title: "The Gilt Edge",
    genre: "Period Drama",
    year: 2023, age: "15+", match: 93,
    img: "https://picsum.photos/seed/giltedge/300/170",
    heroImg: "https://picsum.photos/seed/giltedge/820/340",
    progress: null,
    desc: "London, 1887. A forger teams up with a duchess to expose a corrupt empire."
  },
  {
    id: 10,
    title: "Ghost Signal",
    genre: "Sci-Fi, Horror",
    year: 2024, age: "18+", match: 90,
    img: "https://picsum.photos/seed/ghostsig/300/170",
    heroImg: "https://picsum.photos/seed/ghostsig/820/340",
    progress: null,
    desc: "A deep-space relay station begins receiving transmissions from a ship lost 60 years ago."
  },
  {
    id: 11,
    title: "Undertow",
    genre: "Crime, Drama",
    year: 2022, age: "18+", match: 87,
    img: "https://picsum.photos/seed/undertow11/300/170",
    heroImg: "https://picsum.photos/seed/undertow11/820/340",
    progress: null,
    desc: "A harbour pilot discovers the cargo ships she guides carry far more than goods."
  },
  {
    id: 12,
    title: "Bright Descent",
    genre: "Action, Fantasy",
    year: 2024, age: "13+", match: 96,
    img: "https://picsum.photos/seed/brightdesc/300/170",
    heroImg: "https://picsum.photos/seed/brightdesc/820/340",
    progress: null,
    desc: "A celestial guardian falls to Earth and must protect humanity from the darkness she brought with her."
  },
];

// continue-watching: same movies but with a progress value (0–100)
const continueMovies = [
  { ...movies[0], progress: 62 },
  { ...movies[2], progress: 38 },
  { ...movies[5], progress: 81 },
  { ...movies[7], progress: 15 },
  { ...movies[9], progress: 55 },
];

// which movies go in which row
const rows = {
  trending: movies.slice(0, 8),
  continue: continueMovies,
  picks:    [...movies].reverse().slice(0, 8),
  action:   movies.filter(m => m.genre.includes("Action") || m.genre.includes("Sci-Fi")),
};


// ---- build card thumbnail using a real dummy image ----
function buildPoster(movie) {
  // using a real <img> tag now instead of SVG shapes
  // object-fit: cover makes it fill the card nicely
  return `
    <img
      src="${movie.img}"
      alt="${movie.title} poster"
      class="card-thumb"
      loading="lazy"
    />
  `;
}


// ---- build modal hero banner using a real dummy image ----
function buildModalPoster(movie) {
  // we layer the image, a dark gradient on top, and the title text
  return `
    <div class="modal-hero-wrap">
      <img
        src="${movie.heroImg}"
        alt="${movie.title} banner"
        class="modal-hero-img"
      />
      <!-- dark gradient so the title text is readable -->
      <div class="modal-hero-gradient"></div>
      <!-- title text on top of image -->
      <div class="modal-hero-title">${movie.title}</div>
    </div>
  `;
}


// ---- create a single card element ----
function createCard(movie, showProgress) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = movie.id;

  // progress bar (only for continue-watching row)
  const progressHTML = showProgress && movie.progress != null
    ? `<div class="card-progress-wrap">
         <div class="card-progress-fill" style="width: ${movie.progress}%"></div>
       </div>`
    : "";

  card.innerHTML = `
    <div class="card-poster">
      ${buildPoster(movie)}
      ${progressHTML}
    </div>
    <div class="card-info">
      <div class="card-actions">
        <button class="card-icon-btn play">▶</button>
        <button class="card-icon-btn">+</button>
        <button class="card-icon-btn">👍</button>
        <button class="card-icon-btn more-info" style="margin-left:auto">⌄</button>
      </div>
      <div class="card-info-title">${movie.title}</div>
      <div class="card-info-row">
        <span class="card-match">${movie.match}% Match</span>
        <span class="card-year">${movie.year}</span>
        <span class="card-age">${movie.age}</span>
      </div>
      <div class="card-genres">${movie.genre}</div>
    </div>
  `;

  // click card → open modal
  card.addEventListener("click", function () {
    openModal(movie);
  });

  // clicking the play button → open player, skip the modal
  card.querySelector(".card-icon-btn.play").addEventListener("click", function (e) {
    e.stopPropagation();
    openPlayer(movie.title);
  });

  return card;
}


// ---- fill all the row containers with cards ----
function buildAllRows() {
  for (const [rowId, movieList] of Object.entries(rows)) {
    const container = document.getElementById(rowId);
    if (!container) continue;

    const showProgress = (rowId === "continue");

    movieList.forEach(movie => {
      container.appendChild(createCard(movie, showProgress));
    });
  }
}


// ---- left/right arrow scrolling ----
function setupArrows() {
  document.querySelectorAll(".row-arrow").forEach(arrow => {
    arrow.addEventListener("click", function () {
      const rowId = this.dataset.row;
      const row   = document.getElementById(rowId);
      const dir   = this.classList.contains("left-arrow") ? -1 : 1;
      row.scrollBy({ left: dir * 600, behavior: "smooth" });
    });
  });
}


// ============================================
// MODAL
// ============================================
const modalOverlay = document.getElementById("modalOverlay");
const modalClose   = document.getElementById("modalClose");
const modalHero    = document.getElementById("modalHero");
const modalTitle   = document.getElementById("modalTitle");
const modalMeta    = document.getElementById("modalMeta");
const modalDesc    = document.getElementById("modalDesc");
const modalGenres  = document.getElementById("modalGenres");

function openModal(movie) {
  // put image banner + gradient + title inside modal hero area
  modalHero.innerHTML = buildModalPoster(movie);

  modalTitle.textContent = movie.title;
  modalMeta.innerHTML = `
    <span style="color:#46d369;font-weight:700">${movie.match}% Match</span>
    <span>${movie.year}</span>
    <span style="border:1px solid #888;padding:0 5px">${movie.age}</span>
    <span style="border:1px solid #888;padding:0 5px">HD</span>
  `;
  modalDesc.textContent   = movie.desc;
  modalGenres.textContent = movie.genre;

  // wire up play button in modal
  modalOverlay.querySelector(".btn-play").onclick = () => {
    closeModal();
    openPlayer(movie.title);
  };

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

// click the dark backdrop to close
modalOverlay.addEventListener("click", function (e) {
  if (e.target === modalOverlay) closeModal();
});


// ============================================
// FAKE VIDEO PLAYER
// ============================================
const playOverlay  = document.getElementById("playOverlay");
const playClose    = document.getElementById("playClose");
const playerTitle  = document.getElementById("playerTitle");
const progressFill = document.getElementById("progressFill");
const playerTime   = document.getElementById("playerTime");
const playPauseBtn = document.getElementById("playPauseBtn");

let playerInterval = null;
let currentSeconds = 0;
let totalSeconds   = 8040; // 2h 14m
let playing        = true;

function openPlayer(title) {
  playerTitle.textContent  = title;
  currentSeconds           = 0;
  playing                  = true;
  playPauseBtn.textContent = "⏸";
  progressFill.style.width = "0%";
  playerTime.textContent   = "0:00 / 2:14:00";

  playOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  startPlayerTick();
}

function startPlayerTick() {
  clearInterval(playerInterval);
  playerInterval = setInterval(function () {
    if (!playing) return;
    currentSeconds++;
    if (currentSeconds >= totalSeconds) {
      clearInterval(playerInterval);
      playPauseBtn.textContent = "▶";
      playing = false;
    }
    updatePlayerUI();
  }, 1000);
}

function updatePlayerUI() {
  const pct = (currentSeconds / totalSeconds) * 100;
  progressFill.style.width = pct + "%";
  playerTime.textContent   = `${formatTime(currentSeconds)} / 2:14:00`;
}

function formatTime(sec) {
  const h  = Math.floor(sec / 3600);
  const m  = Math.floor((sec % 3600) / 60);
  const s  = sec % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

playPauseBtn.addEventListener("click", function () {
  playing = !playing;
  playPauseBtn.textContent = playing ? "⏸" : "▶";
});

playClose.addEventListener("click", function () {
  clearInterval(playerInterval);
  playOverlay.classList.remove("open");
  document.body.style.overflow = "";
});


// ============================================
// HERO PLAY BUTTON
// ============================================
document.getElementById("playBtn").addEventListener("click", function () {
  openPlayer("Dark Mirror");
});


// ============================================
// NAVBAR — scroll effect + search box toggle
// ============================================
const navbar     = document.getElementById("navbar");
const searchIcon = document.getElementById("searchIcon");
const navSearch  = document.getElementById("navSearch");

window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

searchIcon.addEventListener("click", function () {
  navSearch.classList.toggle("open");
  if (navSearch.classList.contains("open")) navSearch.focus();
});

navSearch.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    navSearch.classList.remove("open");
    navSearch.value = "";
  }
});


// ============================================
// HAMBURGER MENU (mobile)
// ============================================
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
  } else {
    navLinks.style.display       = "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position      = "absolute";
    navLinks.style.top           = "68px";
    navLinks.style.left          = "0";
    navLinks.style.right         = "0";
    navLinks.style.background    = "#141414";
    navLinks.style.padding       = "16px 4%";
    navLinks.style.gap           = "16px";
  }
});


// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  buildAllRows();
  setupArrows();
});
