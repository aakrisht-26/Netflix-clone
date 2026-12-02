const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8, year: 2010, video: "assets/videos/inception.mp4", thumb: "assets/thumbnails/inception.jpg" },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6, year: 2014, video: "assets/videos/interstellar.mp4", thumb: "assets/thumbnails/interstellar.jpg" },
  { title: "The Pursuit of Happyness", genre: "Drama", rating: 8.0, year: 2006, video: "assets/videos/pursuit.mp4", thumb: "assets/thumbnails/pursuit.jpg" },
  { title: "Avengers: Endgame", genre: "Action", rating: 8.4, year: 2019, video: "assets/videos/endgame.mp4", thumb: "assets/thumbnails/endgame.jpg" },
  { title: "Joker", genre: "Drama", rating: 8.5, year: 2019, video: "assets/videos/joker.mp4", thumb: "assets/thumbnails/joker.jpg" },
  { title: "Dune", genre: "Sci-Fi", rating: 8.2, year: 2021, video: "assets/videos/dune.mp4", thumb: "assets/thumbnails/dune.jpg" },
  { title: "Parasite", genre: "Thriller", rating: 8.6, year: 2019, video: "assets/videos/parasite.mp4", thumb: "assets/thumbnails/parasite.jpg" },
  { title: "Gladiator", genre: "Action", rating: 8.5, year: 2000, video: "assets/videos/gladiator.mp4", thumb: "assets/thumbnails/gladiator.jpg" },
  { title: "Titanic", genre: "Drama", rating: 7.9, year: 1997, video: "assets/videos/titanic.mp4", thumb: "assets/thumbnails/titanic.jpg" },
  { title: "The Shawshank Redemption", genre: "Drama", rating: 9.3, year: 1994, video: "assets/videos/shawshank.mp4", thumb: "assets/thumbnails/shawshank.jpg" }
];

// listKey is "watchlist" or "liked" on those pages: the matching button then removes the film.
function renderMovies(list, containerId = "movieContainer", listKey = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  if (listKey && list.length === 0) {
    container.innerHTML = `<p class="empty-list">Nothing here yet. Add films from the <a href="main.html">home page</a>.</p>`;
    return;
  }

  list.forEach(movie => {
    const watchlistButton = listKey === "watchlist"
      ? `<button onclick="removeFrom('watchlist', '${movie.title}')">Remove</button>`
      : `<button onclick="addToWatchlist('${movie.title}')">+ Watchlist</button>`;
    const likeButton = listKey === "liked"
      ? `<button onclick="removeFrom('liked', '${movie.title}')">Unlike</button>`
      : `<button onclick="likeMovie('${movie.title}')">❤ Like</button>`;
    container.innerHTML += `
      <div class="movie-card">
        <img src="${movie.thumb}" alt="${movie.title}">
        <video src="${movie.video}" muted loop preload="metadata"></video>
        <div class="movie-info">
          <h3>${movie.title}</h3>
          <p>${movie.genre} | ⭐ ${movie.rating.toFixed(1)} | ${movie.year}</p>
        </div>
        <div class="btn-group">
          <button onclick="playMovie('${movie.video}')">Play</button>
          ${watchlistButton}
          ${likeButton}
        </div>
      </div>
    `;
  });

  // Hover video preview
  container.querySelectorAll('.movie-card').forEach(card => {
    const video = card.querySelector('video');
    card.addEventListener('mouseenter', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

// Play video in new tab
function playMovie(url) { window.open(url, "_blank"); }

// Watchlist / Liked storage
function addToWatchlist(title) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  if (!watchlist.includes(title)) watchlist.push(title);
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  alert(`${title} added to Watchlist!`);
}

function likeMovie(title) {
  let liked = JSON.parse(localStorage.getItem("liked")) || [];
  if (!liked.includes(title)) liked.push(title);
  localStorage.setItem("liked", JSON.stringify(liked));
  alert(`You liked ${title}!`);
}

function removeFrom(key, title) {
  const list = (JSON.parse(localStorage.getItem(key)) || []).filter(t => t !== title);
  localStorage.setItem(key, JSON.stringify(list));
  if (key === "watchlist") renderWatchlist();
  else renderLiked();
}

// Render Watchlist & Liked sections
function renderWatchlist() {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  renderMovies(movies.filter(m => watchlist.includes(m.title)), "watchlistContainer", "watchlist");
}

function renderLiked() {
  let liked = JSON.parse(localStorage.getItem("liked")) || [];
  renderMovies(movies.filter(m => liked.includes(m.title)), "likedContainer", "liked");
}

// Filtering & Sorting: both selects apply together, so changing one keeps the other
function applyFilters() {
  const genre = document.getElementById("genreSelect").value;
  const type = document.getElementById("sortSelect").value;
  const list = movies
    .filter(m => genre === "all" || m.genre === genre)
    .sort((a, b) => type === "rating" ? b.rating - a.rating : b.year - a.year);
  renderMovies(list);
}

// Login & Redirect
// There are no accounts: the name only stays in this browser.
function login() {
  const user = document.getElementById("username")?.value.trim();

  if (user) {
    localStorage.setItem("user", user);
    window.location.href = "main.html"; // redirect to main page
  } else {
    alert("Enter your name, or continue as a guest");
  }
}

function continueAsGuest() {
  localStorage.setItem("user", "Guest");
  window.location.href = "main.html";
}

function logout() {
  localStorage.removeItem("user"); // keep the watchlist and likes for the next visit
  window.location.href = "index.html"; // back to login page
}

// Auto-render on page load
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("movieContainer")) applyFilters();
  if (document.getElementById("watchlistContainer")) renderWatchlist();
  if (document.getElementById("likedContainer")) renderLiked();
});
