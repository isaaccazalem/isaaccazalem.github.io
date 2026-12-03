export function initTheme() {
  const themeButton = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");
    if (!themeButton) return;

    themeButton.textContent = isLight ? "☾" : "☼";
    themeButton.setAttribute(
      "aria-label",
      isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro"
    );
  }

  updateThemeButton();
  if (!themeButton) return;

  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const theme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";
    localStorage.setItem("portfolio-theme", theme);
    updateThemeButton();
  });
}

export function initPreloader() {
  const preloader = document.getElementById("preloader");
  const progressFill = document.getElementById("progress-fill");
  const percentageText = document.getElementById("percentage");

  if (!preloader || !progressFill || !percentageText) return;

  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.body.style.overflow = "hidden";

  if (reducirMovimiento) {
    progressFill.style.width = "100%";
    percentageText.textContent = "100%";
    preloader.classList.add("hidden");
    document.body.style.overflow = "";
    return;
  }

  let progress = 0;
  const duration = 3000; // Duración total en milisegundos
  const intervalTime = 25;
  const step = 100 / (duration / intervalTime);

  const timer = setInterval(() => {
    progress += step;

    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);

      setTimeout(() => {
        preloader.classList.add("hidden");
        document.body.style.overflow = "";
      }, 400);
    }

    const currentPercent = Math.floor(progress);
    progressFill.style.width = `${progress}%`;
    percentageText.textContent = `${currentPercent}%`;
  }, intervalTime);
}

export function initAnimaciones() {
  const elementos = document.querySelectorAll("[data-reveal]");
  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!elementos.length) return;

  // Si el visitante prefiere menos movimiento, el contenido queda visible.
  if (reducirMovimiento || !("IntersectionObserver" in window)) {
    elementos.forEach(function (elemento) {
      elemento.classList.add("is-visible");
    });
    return;
  }

  document.documentElement.classList.add("animaciones-activas");

  const observador = new IntersectionObserver(
    function (entradas, observer) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elementos.forEach(function (elemento) {
    observador.observe(elemento);
  });
}
