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
if (mascotHost && window.PageMascot) {
  window.PageMascot.createMascot(mascotHost, {
    directions: "https://koboyo.com/page-mascot/mascots/cat-directions.webp",
    reactions: "https://koboyo.com/page-mascot/mascots/cat-reactions.webp",
    size: window.matchMedia("(max-width: 700px)").matches ? 88 : 112,
    label: "gatito",
    className: "mascota-portafolio"
  });
}

initPreloader();
initSkills();
initAnimaciones();
initTheme();
initProjects();
initContact();
initFooter();
