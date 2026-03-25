const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

const newsItems = [
  {
    slug: "festival-ciencias",
    title: "Festival de Ciencias 2026",
    subtitle: "Nuestros alumnos presentaron proyectos creativos e innovadores.",
    date: "15 de enero de 2026",
    image: "images/noticia1.jpg",
    excerpt: "Una jornada llena de experimentos, curiosidad y trabajo en equipo.",
    body: `
      <p>El Festival de Ciencias reunió a estudiantes de distintos niveles para exponer proyectos sobre energía, reciclaje, robótica y experimentación escolar.</p>
      <p>Las familias visitaron los módulos, convivieron con docentes y conocieron de cerca el trabajo que los alumnos desarrollaron durante varias semanas.</p>
      <p>Este evento fortalece la seguridad al exponer, el pensamiento crítico y la capacidad de resolver problemas con creatividad.</p>
    `
  },
  {
    slug: "semana-lectura",
    title: "Semana de la Lectura",
    subtitle: "Cuentacuentos, lectura guiada y actividades para fortalecer la imaginación.",
    date: "08 de enero de 2026",
    image: "images/noticia2.jpg",
    excerpt: "Una experiencia que acerca a nuestros estudiantes al gusto por leer.",
    body: `
      <p>Durante la Semana de la Lectura se realizaron dinámicas por grado, lectura en voz alta, préstamo de libros y rincones literarios en distintas áreas del colegio.</p>
      <p>La actividad buscó impulsar la comprensión lectora, la expresión oral y el amor por los libros desde edades tempranas.</p>
      <p>Los alumnos compartieron recomendaciones, escribieron reseñas y participaron en actividades artísticas inspiradas en sus historias favoritas.</p>
    `
  },
  {
    slug: "torneo-deportivo",
    title: "Torneo Deportivo Kodaly",
    subtitle: "Convivencia, disciplina y trabajo en equipo dentro de nuestra comunidad.",
    date: "20 de diciembre de 2025",
    image: "images/noticia3.jpg",
    excerpt: "El deporte también forma parte del desarrollo integral de nuestros alumnos.",
    body: `
      <p>El torneo interno permitió que los estudiantes participaran en encuentros recreativos y competitivos, reforzando hábitos saludables y valores como el respeto y la perseverancia.</p>
      <p>Se llevaron a cabo actividades por categorías, con el acompañamiento del personal docente y la presencia de madres y padres de familia.</p>
      <p>El cierre del evento incluyó reconocimientos a la participación, actitud y espíritu deportivo.</p>
    `
  },
  {
    slug: "reinscripciones-abiertas",
    title: "Reinscripciones abiertas",
    subtitle: "Ya puedes apartar tu lugar para el próximo ciclo escolar.",
    date: "02 de diciembre de 2025",
    image: "images/noticia4.jpg",
    excerpt: "Atención personalizada para familias que continúan su camino con nosotros.",
    body: `
      <p>El proceso de reinscripción ya está disponible para todas las familias que desean continuar formando parte del Colegio Kodaly.</p>
      <p>Invitamos a la comunidad a acercarse al área administrativa para conocer requisitos, fechas y beneficios del proceso anticipado.</p>
      <p>Seguimos trabajando para ofrecer una experiencia educativa de calidad, cercana y ordenada.</p>
    `
  }
];

const newsGrid = document.getElementById("newsGrid");
const newsModal = document.getElementById("newsModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalImage = document.getElementById("modalImage");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");
const shareLinkBtn = document.getElementById("shareLinkBtn");

let activeNewsSlug = "";

function getDelayClass(index) {
  const delays = ["delay-1", "delay-2", "delay-3", "delay-4", "delay-5", "delay-6"];
  return delays[index] || "";
}

function renderNews() {
  if (!newsGrid) return;

  newsGrid.innerHTML = newsItems
  .map(
    (item, index) => `
      <article class="news-card reveal ${getDelayClass(index)}">
        <button class="news-thumb" data-slug="${item.slug}" aria-label="Abrir noticia ${item.title}">
          <img src="${item.image}" alt="${item.title}" />
        </button>
        <div class="news-body">
          <span class="news-date">${item.date}</span>
          <h3>${item.title}</h3>
          <p>${item.excerpt}</p>
        </div>
      </article>
    `
  )
  .join("");

  document.querySelectorAll(".news-thumb").forEach((button) => {
    button.addEventListener("click", () => {
      openNews(button.dataset.slug);
    });
  });
}

function openNews(slug) {
  const item = newsItems.find((news) => news.slug === slug);
  if (!item || !newsModal) return;

  activeNewsSlug = slug;
  modalTitle.textContent = item.title;
  modalSubtitle.textContent = item.subtitle;
  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalText.innerHTML = item.body;

  newsModal.classList.add("active");
  newsModal.setAttribute("aria-hidden", "false");

  history.replaceState(null, "", `#noticia-${slug}`);
}

function closeNews() {
  if (!newsModal) return;

  newsModal.classList.remove("active");
  newsModal.setAttribute("aria-hidden", "true");
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

if (modalClose) {
  modalClose.addEventListener("click", closeNews);
}

if (newsModal) {
  newsModal.addEventListener("click", (event) => {
    if (event.target === newsModal) {
      closeNews();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && newsModal && newsModal.classList.contains("active")) {
    closeNews();
  }
});

if (shareLinkBtn) {
  shareLinkBtn.addEventListener("click", async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#noticia-${activeNewsSlug}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      shareLinkBtn.textContent = "Enlace copiado";
      setTimeout(() => {
        shareLinkBtn.textContent = "Copiar enlace para compartir";
      }, 1800);
    } catch (error) {
      shareLinkBtn.textContent = "No se pudo copiar";
      setTimeout(() => {
        shareLinkBtn.textContent = "Copiar enlace para compartir";
      }, 1800);
    }
  });
}

const track = document.getElementById("carouselTrack");
const dotsContainer = document.getElementById("carouselDots");
const slides = Array.from(document.querySelectorAll(".slide"));
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;
let autoPlay = null;

function buildDots() {
  if (!dotsContainer || !slides.length) return;

  dotsContainer.innerHTML = slides
    .map(
      (_, index) =>
        `<button class="dot ${index === 0 ? "active" : ""}" data-index="${index}" aria-label="Ir a la imagen ${index + 1}"></button>`
    )
    .join("");

  dotsContainer.querySelectorAll(".dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.index));
      resetAutoPlay();
    });
  });
}

function goToSlide(index) {
  if (!track || !slides.length) return;

  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dotsContainer.querySelectorAll(".dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
}

function startAutoPlay() {
  if (!slides.length) return;

  autoPlay = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4500);
}

function resetAutoPlay() {
  clearInterval(autoPlay);
  startAutoPlay();
}

if (prevSlide) {
  prevSlide.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    resetAutoPlay();
  });
}

if (nextSlide) {
  nextSlide.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    resetAutoPlay();
  });
}

renderNews();
buildDots();
startAutoPlay();
initScrollReveal();

const currentHash = window.location.hash;
if (currentHash.startsWith("#noticia-")) {
  openNews(currentHash.replace("#noticia-", ""));
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}