export function renderSkills() {
  return /* html */ `
    <section class="section-wrap container skills-section" id="habilidades" data-reveal>
      <p class="eyebrow">Lo que uso</p>
      <h2>Habilidades y <span>tecnologías</span></h2>

      <div class="skill-grid">
        <article class="skill-item" data-skill="90">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/java.png" alt="" /></span>
            <div>
              <h3>Java</h3>
              <small>Programación orientada a objetos</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>

        <article class="skill-item" data-skill="85">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/sql.png" alt="" /></span>
            <div>
              <h3>SQL</h3>
              <small>Base de datos</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>

        <article class="skill-item" data-skill="70">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/nodejs.png" alt="" /></span>
            <div>
              <h3>Node.js</h3>
              <small>Entorno de ejecución para JavaScript</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>

        <article class="skill-item" data-skill="75">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/bootstrap.svg" alt="" /></span>
            <div>
              <h3>Bootstrap</h3>
              <small>Diseño adaptable</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>

        <article class="skill-item" data-skill="65">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/github.png" alt="" /></span>
            <div>
              <h3>Git</h3>
              <small>Control de versiones</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>

        <article class="skill-item" data-skill="70">
          <div class="skill-heading">
            <span class="skill-icon"><img src="./assets/icons/scrum.png" alt="" /></span>
            <div>
              <h3>Scrum</h3>
              <small>Metodología de desarrollo</small>
            </div>
            <b>0%</b>
          </div>
          <div class="progress">
            <span></span>
          </div>
        </article>
      </div>
    </section>
  `;
}

export function initSkills() {
  const section = document.querySelector(".skills-section");
  const items = document.querySelectorAll(".skill-item");

  if (!section || !items.length) return;

  function mostrarValorFinal(item) {
    const target = Number(item.dataset.skill);
    item.querySelector(".skill-heading b").textContent = `${target}%`;
    item.querySelector(".progress span").style.width = `${target}%`;
  }

  function animarHabilidad(item) {
    const target = Number(item.dataset.skill);
    const numero = item.querySelector(".skill-heading b");
    const barra = item.querySelector(".progress span");
    const inicio = performance.now();
    const duracion = 2000;

    function actualizar(tiempo) {
      const avance = Math.min((tiempo - inicio) / duracion, 1);
      const suave = 1 - Math.pow(1 - avance, 3);
      const valor = Math.round(target * suave);

      numero.textContent = `${valor}%`;
      barra.style.width = `${valor}%`;

      if (avance < 1) {
        requestAnimationFrame(actualizar);
      }
    }

    requestAnimationFrame(actualizar);
  }

  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducirMovimiento || !("IntersectionObserver" in window)) {
    items.forEach(mostrarValorFinal);
    return;
  }

  items.forEach(function (item) {
    item.querySelector(".progress span").style.width = "0%";
  });

  const observador = new IntersectionObserver(function (entradas, observer) {
    if (entradas.some((entrada) => entrada.isIntersecting)) {
      items.forEach(animarHabilidad);
      observer.disconnect();
    }
  }, { threshold: 0.25 });

  observador.observe(section);
}