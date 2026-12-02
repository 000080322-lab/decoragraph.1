
// ============================================================
// CONFIGURACIÓN DE WHATSAPP (INCLUYE CÓDIGO DE PAÍS 52)
// ============================================================
const TELEFONO_WHATSAPP = "527775391397";

// 1. Enviar datos del formulario directo a WhatsApp
function enviarCotizacionWhatsApp(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const tipoEvento = document.getElementById("tipoEvento").value;
  const fechaRaw = document.getElementById("fechaEvento").value;

  const partesFecha = fechaRaw.split("-");
  const fechaFormateada = partesFecha.length === 3
    ? `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`
    : fechaRaw;

  const mensaje = `¡Hola Decoragraph! 👋 Acabo de llenar el formulario en su página web para solicitar una *cotización de papel picado personalizado*:\n\n` +
                  `👤 *Nombre:* ${nombre}\n` +
                  `🎉 *Tipo de evento:* ${tipoEvento}\n` +
                  `📅 *Fecha del evento:* ${fechaFormateada}\n\n` +
                  `¿Me podrían apoyar con información y precios?`;

  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

// 2. Mensaje automático cuando presionan el botón de dudas
function abrirWhatsAppDudas() {
  const mensajeDudas = `¡Hola Decoragraph! 👋 Estaba viendo su página web de *papel picado personalizado* y me gustaría resolver una duda antes de hacer mi pedido.`;
  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensajeDudas)}`;
  window.open(url, "_blank");
}

// 3. Preseleccionar categoría en el formulario desde las tarjetas
function preseleccionarEvento(categoria) {
  const select = document.getElementById("tipoEvento");
  if (!select) return;

  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value === categoria) {
      select.selectedIndex = i;
      break;
    }
  }
}

// 4. Lógica de los 3 carruseles independientes en "Para cada ocasión"
const estadosCarrusel = [0, 0, 0];

function inicializarCarruseles() {
  document.querySelectorAll(".mini-carousel").forEach((carousel, index) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = track.querySelectorAll("img");
    const dotsContainer = carousel.querySelector(".carousel-dots");

    slides.forEach((_, slideIdx) => {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (slideIdx === 0) dot.classList.add("active");
      dot.onclick = () => irASlide(index, slideIdx);
      dotsContainer.appendChild(dot);
    });
  });
}

function moverCarrusel(carouselIndex, direccion) {
  const carousel = document.querySelector(`.mini-carousel[data-carousel="${carouselIndex}"]`);
  const totalSlides = carousel.querySelectorAll(".carousel-track img").length;
  let nuevoIndice = estadosCarrusel[carouselIndex] + direccion;

  if (nuevoIndice < 0) nuevoIndice = totalSlides - 1;
  if (nuevoIndice >= totalSlides) nuevoIndice = 0;

  irASlide(carouselIndex, nuevoIndice);
}

function irASlide(carouselIndex, slideIndex) {
  estadosCarrusel[carouselIndex] = slideIndex;
  const carousel = document.querySelector(`.mini-carousel[data-carousel="${carouselIndex}"]`);
  const track = carousel.querySelector(".carousel-track");
  const dots = carousel.querySelectorAll(".dot");

  track.style.transform = `translateX(-${slideIndex * 100}%)`;
  dots.forEach((d, idx) => d.classList.toggle("active", idx === slideIndex));
}

// 5. Interactividad de los 3 pasos
const textosPasos = {
  1: "<strong>Paso 1:</strong> Dinos qué celebras, tus colores favoritos y el texto o logotipo. Te asesoramos con el material y la cantidad de metros ideal.",
  2: "<strong>Paso 2:</strong> Nuestro equipo diseña el boceto calado y te lo envía por WhatsApp. No cortamos nada hasta que tú nos des luz verde.",
  3: "<strong>Paso 3:</strong> Producimos tus banderines con acabado limpio y los enviamos listos con cordón para que solo tengas que colgarlos."
};

function seleccionarPaso(numero, elemento) {
  document.querySelectorAll(".step-card").forEach(card => card.classList.remove("active-step"));
  elemento.classList.add("active-step");
  document.getElementById("detalle-paso").innerHTML = textosPasos[numero];
}

window.addEventListener("DOMContentLoaded", inicializarCarruseles);