// ===========================
//       DATA
// ===========================
const movies = [
  { title: "صراع العمالقة",  genre: "أكشن",       rating: 8.5, img: "https://via.placeholder.com/220x300/1a1a2e/FFD700?text=أكشن" },
  { title: "ليلة الأسرار",   genre: "إثارة",       rating: 7.9, img: "https://via.placeholder.com/220x300/1a2e1a/FFD700?text=إثارة" },
  { title: "قلب الكون",      genre: "خيال علمي",   rating: 9.1, img: "https://via.placeholder.com/220x300/2e1a1a/FFD700?text=خيال+علمي" },
  { title: "الرحلة الأخيرة", genre: "دراما",       rating: 8.0, img: "https://via.placeholder.com/220x300/2e2e1a/FFD700?text=دراما" },
  { title: "ضحكة القدر",     genre: "كوميدي",      rating: 7.5, img: "https://via.placeholder.com/220x300/1e2e2e/FFD700?text=كوميدي" },
  { title: "الفارس الأسود",  genre: "أكشن",        rating: 8.8, img: "https://via.placeholder.com/220x300/2a1a2a/FFD700?text=أكشن" },
];

const showtimes = [
  { time: "10:00 ص", hall: "القاعة 1 - عادي" },
  { time: "01:00 م", hall: "القاعة 2 - VIP"  },
  { time: "04:00 م", hall: "القاعة 3 - IMAX" },
  { time: "07:00 م", hall: "القاعة 1 - عادي" },
  { time: "10:00 م", hall: "القاعة 2 - VIP"  },
];

const offers = [
  { icon: "👨‍👩‍👧‍👦", title: "عرض العائلة",    desc: "4 تذاكر + 2 بوشار مجاني بسعر خاص كل يوم جمعة وسبت" },
  { icon: "🎓",        title: "خصم الطلاب",    desc: "خصم 30% على جميع التذاكر لحاملي بطاقة الطالب" },
  { icon: "🌙",        title: "العرض الليلي",   desc: "أسعار مخفضة على العروض بعد الساعة 9 مساءً" },
  { icon: "💑",        title: "عرض الأزواج",    desc: "تذكرتان + وجبة بوشار مشتركة بسعر استثنائي" },
];

// ===========================
//   RENDER MOVIES
// ===========================
function renderMovies(list) {
  const grid = document.getElementById("moviesGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">😔 لا توجد أفلام مطابقة للبحث</div>`;
    return;
  }

  list.forEach((movie) => {
    const stars = getStars(movie.rating);
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.img}" alt="${movie.title}" loading="lazy"/>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="genre">🎭 ${movie.genre}</div>
        <div class="rating">${stars} ${movie.rating} / 10</div>
        <button class="book-btn" onclick="goToBooking('${movie.title}')">🎟️ احجز الآن</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===========================
//   STAR RATING
// ===========================
function getStars(rating) {
  const full  = Math.floor(rating / 2);
  const half  = rating % 2 >= 1 ? 1 : 0;
  const empty = 5 - full - half;
  return "⭐".repeat(full) + (half ? "✨" : "") + "☆".repeat(empty);
}

// ===========================
//   FILTER MOVIES
// ===========================
function filterMovies() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const genre  = document.getElementById("genreFilter").value;

  const filtered = movies.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search);
    const matchGenre  = genre === "all" || m.genre === genre;
    return matchSearch && matchGenre;
  });

  renderMovies(filtered);
}

// ===========================
//   RENDER SHOWTIMES
// ===========================
function renderShowtimes() {
  const grid = document.getElementById("timesGrid");
  showtimes.forEach((s) => {
    const box = document.createElement("div");
    box.className = "time-box";
    box.innerHTML = `<div class="time">${s.time}</div><div class="hall">🏛️ ${s.hall}</div>`;
    box.addEventListener("click", () => {
      document.querySelectorAll(".time-box").forEach(b => b.classList.remove("active"));
      box.classList.add("active");
    });
    grid.appendChild(box);
  });
}

// ===========================
//   RENDER OFFERS
// ===========================
function renderOffers() {
  const grid = document.getElementById("offersGrid");
  offers.forEach((o) => {
    const card = document.createElement("div");
    card.className = "offer-card";
    card.innerHTML = `
      <div class="icon">${o.icon}</div>
      <h3>${o.title}</h3>
      <p>${o.desc}</p>
    `;
    grid.appendChild(card);
  });
}

// ===========================
//   FILL MOVIE SELECT
// ===========================
function fillMovieSelect() {
  const select = document.getElementById("movieSelect");
  movies.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.title;
    opt.textContent = m.title;
    select.appendChild(opt);
  });
}

// ===========================
//   GO TO BOOKING
// ===========================
function goToBooking(title) {
  document.getElementById("movieSelect").value = title;
  scrollToSection("booking");
}

// ===========================
//   SUBMIT BOOKING
// ===========================
function submitBooking(e) {
  e.preventDefault();

  const movie   = document.getElementById("movieSelect").value;
  const time    = document.getElementById("timeSelect").value;
  const hall    = document.getElementById("hallSelect").value;
  const tickets = document.getElementById("ticketCount").value;
  const name    = document.getElementById("userName").value.trim();
  const phone   = document.getElementById("userPhone").value.trim();
  const result  = document.getElementById("bookingResult");

  if (!movie || !time || !hall || !tickets || !name || !phone) {
    result.className = "booking-result error";
    result.textContent = "⚠️ من فضلك أكمل جميع البيانات!";
    return;
  }

  result.className = "booking-result success";
  result.innerHTML = `
    ✅ تم الحجز بنجاح!<br><br>
    🎬 الفيلم: <strong>${movie}</strong><br>
    🕐 الموعد: <strong>${time}</strong><br>
    🏛️ القاعة: <strong>${hall}</strong><br>
    🪑 عدد التذاكر: <strong>${tickets}</strong><br>
    👤 الاسم: <strong>${name}</strong><br>
    📱 الهاتف: <strong>${phone}</strong>
  `;

  document.getElementById("bookingForm").reset();

  setTimeout(() => {
    result.style.display = "none";
    result.className = "booking-result";
  }, 6000);
}

// ===========================
//   SCROLL TO SECTION
// ===========================
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ===========================
//   NAVBAR SCROLL EFFECT
// ===========================
window.addEventListener("scroll", () => {
  const navbar   = document.getElementById("navbar");
  const scrollBtn = document.getElementById("scrollTop");

  navbar.classList.toggle("scrolled", window.scrollY > 50);
  scrollBtn.classList.toggle("visible", window.scrollY > 300);
});

// ===========================
//   HAMBURGER MENU
// ===========================
document.getElementById("hamburger").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});

// ===========================
//   INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  renderMovies(movies);
  renderShowtimes();
  renderOffers();
  fillMovieSelect();
});