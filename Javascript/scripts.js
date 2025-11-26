
// ---------- Cambio de lenguaje ------------

var check = document.querySelector(".check")
check.addEventListener('click', idioma);

// identificar pagina actual

const paginaActual = window.location.pathname.split("/").pop();
console.log(paginaActual)
function idioma(){
  let id = check.checked;
  if (id == true){
    location.href = `en/${paginaActual}`;
    } else{
      location.href = `../${paginaActual}`; 
    }
 
}

// -------------- Menu desplegable ------------------

document.addEventListener('DOMContentLoaded', function () {
  const boton = document.querySelector('.hamburguesa');
  const nav = document.getElementById('main-nav');

  if (!boton || !nav) return;

  // Abrir y cerrar el menu

  function abrirCerrarMenu() {
    const abierto = nav.classList.toggle('menu--open');
    boton.classList.toggle('is-active', abierto);
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    document.body.style.overflow = abierto ? 'hidden' : '';
  }

  boton.addEventListener('click', function (e) {
    e.stopPropagation();
    abrirCerrarMenu();
  });

  // Cerrar al  hacer clic en un enlace

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (nav.classList.contains('menu--open')) {
        nav.classList.remove('menu--open');
        boton.classList.remove('is-active');
        boton.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  // Cerrar cuando haces clic fuera del menu

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('menu--open')) {
      if (!nav.contains(e.target) && !boton.contains(e.target)) {
        nav.classList.remove('menu--open');
        boton.classList.remove('is-active');
        boton.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });

  // Cerrar con ESC

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('menu--open')) {
      nav.classList.remove('menu--open');
      boton.classList.remove('is-active');
      boton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

});

// ------------ Mensaje de bienvenida segun la hora ------------

function mostrarMensajeBienvenida() {
  const contenedor = document.getElementById('mensaje-bienvenida');
  if (!contenedor) return;

  const hora = new Date().getHours();
  let mensaje = "";

  // Detectar idioma

  const idioma = check && check.checked ? "en" : "es";

  if (idioma === "es") {
    if (hora >= 5 && hora < 12) {
      mensaje = "¡Buenos días! Bienvenido a la cultura mexicana 🇲🇽";
    } else if (hora >= 12 && hora < 19) {
      mensaje = "¡Buenas tardes! Descubre nuestras tradiciones mexicanas";
    } else {
      mensaje = "¡Buenas noches! Disfruta de nuestra cultura mexicana";
    }
  } else {
    if (hora >= 5 && hora < 12) {
      mensaje = "Good morning! Welcome to Mexican culture 🇲🇽";
    } else if (hora >= 12 && hora < 19) {
      mensaje = "Good afternoon! Discover our Mexican traditions";
    } else {
      mensaje = "Good evening! Enjoy our Mexican culture";
    }
  }

  contenedor.textContent = mensaje;
}

// Ejecutar al cargar la página

document.addEventListener('DOMContentLoaded', mostrarMensajeBienvenida);

if (check) {
  check.addEventListener('change', mostrarMensajeBienvenida);
}

// ------------ Slider pagina principal ------------------


function iniciarSlider() {
  const slides = document.querySelectorAll('.slider .slide');
  const Prev = document.querySelector('.slider .prev');
  const Next = document.querySelector('.slider .next');
  if (slides.length === 0) return;

  let indice = 0;

  function mostrarSlide(nuevoIndice) {
    slides[indice].classList.remove('activa');
    indice = (nuevoIndice + slides.length) % slides.length;
    slides[indice].classList.add('activa');
  }

  function mostrarSiguiente() {
    mostrarSlide(indice + 1);
  }

  function mostrarAnterior() {
    mostrarSlide(indice - 1);
  }

  // Cambio automático

  let intervalo = setInterval(mostrarSiguiente, 5000);

  // Cambio manual

  Next.addEventListener('click', () => {
    mostrarSiguiente();
    clearInterval(intervalo);
    intervalo = setInterval(mostrarSiguiente, 5000);
  });

  Prev.addEventListener('click', () => {
    mostrarAnterior();
    clearInterval(intervalo);
    intervalo = setInterval(mostrarSiguiente, 5000);
  });
}

document.addEventListener('DOMContentLoaded', iniciarSlider);
