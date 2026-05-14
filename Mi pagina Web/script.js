
// === Carrito de compras ===
let carrito = [];

function agregarCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  renderCarrito();
}

function renderCarrito() {
  const lista = document.getElementById('lista-carrito');
  const total = document.getElementById('total');
  const contador = document.getElementById('contador');

  if (!lista || !total || !contador) return;

  lista.innerHTML = '';
  let suma = 0;

  carrito.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.nombre} - $${item.precio}`;
    lista.appendChild(li);
    suma += item.precio;
  });

  total.textContent = suma;
  contador.textContent = carrito.length;
}

function toggleCarrito() {
  const panel = document.getElementById('panel-carrito');
  if (!panel) return;
  panel.classList.toggle('abierto');
}

function vaciarCarrito() {
  carrito = [];
  renderCarrito();
}

function filtrarProductos() {
  const query = document.getElementById('buscador')?.value.toLowerCase().trim() || '';
  const productos = document.querySelectorAll('.producto');
  let visibles = 0;

  productos.forEach((producto) => {
    const texto = producto.textContent.toLowerCase();
    const visible = query === '' || texto.includes(query);
    producto.style.display = visible ? '' : 'none';
    if (visible) visibles += 1;
  });

  const mensaje = document.getElementById('sin-resultados');
  if (mensaje) {
    mensaje.style.display = visibles === 0 ? 'block' : 'none';
  }
}

const socialUrls = {
  facebook: 'https://www.facebook.com/VanidadTerciopelo',
  instagram: 'https://www.instagram.com/VanidadTerciopelo',
  whatsapp: 'https://wa.me/1234567890?text=Hola%20Vanidad%20Terciopelo,%20quiero%20más%20información.',
  tiktok: 'https://www.tiktok.com/@vanidadterciopelo'
};

function openSocial(red) {
  const url = socialUrls[red];
  if (!url) {
    console.warn('Red social no válida:', red);
    return;
  }
  window.open(url, '_blank');
}

// Iniciamos el carrito al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  renderCarrito();

  const buscador = document.getElementById('buscador');
  if (buscador) {
    buscador.addEventListener('input', filtrarProductos);
  }
  filtrarProductos();

  const carouselTrack = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.carousel-slide');
  const carouselDots = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentIndex = 0;
  let slideWidth = 0;
  let intervalId = null;

  function updateDots() {
    if (!carouselDots) return;
    const dots = carouselDots.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  function updateCarousel() {
    if (!carouselTrack || slides.length === 0) return;
    slideWidth = slides[0].clientWidth;
    carouselTrack.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
    updateDots();
  }

  function moveNext() {
    if (slides.length === 0) return;
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  }

  function movePrev() {
    if (slides.length === 0) return;
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  function startAutoplay() {
    if (intervalId) return;
    intervalId = setInterval(moveNext, 3000);
  }

  function stopAutoplay() {
    if (!intervalId) return;
    clearInterval(intervalId);
    intervalId = null;
  }

  if (prevBtn) prevBtn.addEventListener('click', movePrev);
  if (nextBtn) nextBtn.addEventListener('click', moveNext);
  if (carouselTrack && slides.length > 0) {
    updateCarousel();
    startAutoplay();
    window.addEventListener('resize', updateCarousel);
  }
});