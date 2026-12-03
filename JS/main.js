import { renderNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";
import { renderAbout } from "./components/about.js";
import { renderSkills, initSkills } from "./components/skills.js";
import { renderCertifications } from "./components/certifications.js";
import { renderProjects, initProjects } from "./components/projects.js";
import { renderContact, initContact } from "./components/contact.js";
import { renderFooter, initFooter } from "./components/footer.js";
import { initPreloader, initAnimaciones, initTheme } from "./animaciones.js";

function mount(id, render) {
  const node = document.getElementById(id);
  if (node) node.innerHTML = render();
}

mount("header", renderNavbar);
mount("hero", renderHero);
mount("about", renderAbout);
mount("skills", renderSkills);
mount("certificaciones", renderCertifications);
mount("projects", renderProjects);
mount("contact", renderContact);
mount("footer", renderFooter);

const mascotHost = document.getElementById("mascota");
const mascotDirections = "https://koboyo.com/page-mascot/mascots/cat-directions.webp";
const mascotReactions = "https://koboyo.com/page-mascot/mascots/cat-reactions.webp";

function preloadMascotSheet(source) {
  return new Promise(function (resolve, reject) {
    const image = new Image();
    const timeout = setTimeout(function () {
      reject(new Error("La hoja de la mascota tardó demasiado en cargar."));
    }, 6000);

    image.onload = function () {
      clearTimeout(timeout);
      resolve();
    };

    image.onerror = function () {
      clearTimeout(timeout);
      reject(new Error("No se pudo cargar una hoja de la mascota."));
    };

    image.src = source;
  });
}

function showLocalMascot() {
  if (!mascotHost) return;

  mascotHost.innerHTML = `
    <button class="mascota-fallback" type="button" aria-label="Jugar con el gatito">
      <img src="./assets/img/cat.gif" alt="" />
    </button>
  `;

  const catButton = mascotHost.querySelector(".mascota-fallback");
  catButton.addEventListener("click", function () {
    catButton.classList.remove("mascota-salto");
    void catButton.offsetWidth;
    catButton.classList.add("mascota-salto");
  });
}

function loadInteractiveMascot() {
  if (!mascotHost || !window.PageMascot) return;

  Promise.all([
    preloadMascotSheet(mascotDirections),
    preloadMascotSheet(mascotReactions)
  ])
    .then(function () {
      mascotHost.innerHTML = "";
      window.PageMascot.createMascot(mascotHost, {
        directions: mascotDirections,
        reactions: mascotReactions,
        size: window.matchMedia("(max-width: 700px)").matches ? 88 : 112,
        label: "gatito",
        className: "mascota-portafolio"
      });
    })
    .catch(showLocalMascot);
}

if (mascotHost) {
  showLocalMascot();

  if (window.PageMascot) {
    loadInteractiveMascot();
  } else {
    window.addEventListener("load", loadInteractiveMascot, { once: true });
  }
}
initPreloader();
initSkills();
initAnimaciones();
initTheme();
initProjects();
initContact();
initFooter();
