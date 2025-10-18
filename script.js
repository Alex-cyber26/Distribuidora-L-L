const searchBar = document.getElementById("searchBar");
const productos = document.querySelectorAll(".producto");
const btnBuscar = document.getElementById("btnBuscar");

// Función de búsqueda
function buscarProductos() {
  const searchText = searchBar.value.toLowerCase().trim();

  productos.forEach(producto => {
    const nombre = producto.dataset.nombre.toLowerCase();
    const categoria = producto.dataset.categoria.toLowerCase();

    if (nombre.includes(searchText) || categoria.includes(searchText)) {
      producto.classList.remove("d-none");
    } else {
      producto.classList.add("d-none");
    }
  });
}

// Evento: presionar Enter
searchBar.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); // evita que se recargue la página
    buscarProductos();
  }
});

// Evento: click en la lupa
btnBuscar.addEventListener("click", buscarProductos);

// ----------------------------
// Mantengo tu orden y limitador
// ----------------------------

// Ordenar por categoría
function ordenarPorCategoria() {
  let contenedor = document.getElementById("productos");
  let productos = Array.from(contenedor.getElementsByClassName("producto"));

  productos.sort((a, b) => {
    let catA = a.dataset.categoria.toLowerCase();
    let catB = b.dataset.categoria.toLowerCase();
    return catA.localeCompare(catB);
  });

  productos.forEach(p => contenedor.appendChild(p));
}
document.addEventListener("DOMContentLoaded", ordenarPorCategoria);

// Limitar productos visibles
//function limitarProductos() {
  //const productos = document.querySelectorAll(".producto");
  //const ancho = window.innerWidth;
  //let maxProductos;

  //if (ancho >= 992) { 
   // maxProductos = 28; // 5 columnas × 5 filas
  //} else if (ancho >= 768) { 
    maxProductos = 24; // 4 columnas × 6 filas
  //} else { 
   // maxProductos = 10; // 2 columnas × 5 filas
  //}

  //productos.forEach((producto, index) => {
   // if (index < maxProductos) {
    //  producto.classList.remove("d-none");
   // } else {
    //  producto.classList.add("d-none");
    //}
  //});
//} 

// -------------------------------------
// PAGINACIÓN DE PRODUCTOS (ARRIBA Y ABAJO)
// -------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const productos = Array.from(document.querySelectorAll(".producto"));
  const paginationTop = document.getElementById("pagination-top");
  const paginationBottom = document.getElementById("pagination-bottom");

  let currentPage = 1;
  let productosPorPagina;

  // Calcular cuántos productos por página según el ancho
  function calcularProductosPorPagina() {
    const ancho = window.innerWidth;
    if (ancho >= 992) productosPorPagina = 28; // PC
    else if (ancho >= 768) productosPorPagina = 21; // Tablet
    else productosPorPagina = 16; // Celular
  }

  // Mostrar productos según la página
  function mostrarPagina(pagina) {
    calcularProductosPorPagina();

    const inicio = (pagina - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;

    productos.forEach((producto, index) => {
      producto.classList.toggle("d-none", !(index >= inicio && index < fin));
    });

    actualizarPaginacion(pagina);
  }

  // Crear estructura de paginación
  function crearPaginacion(paginaActual, container) {
    const totalPaginas = Math.ceil(productos.length / productosPorPagina);
    container.innerHTML = "";

    // Botón anterior
    const prevItem = document.createElement("li");
    prevItem.className = "page-item" + (paginaActual === 1 ? " disabled" : "");
    prevItem.innerHTML = `<a class="page-link" href="#">&laquo;</a>`;
    prevItem.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentPage > 1) {
        currentPage--;
        mostrarPagina(currentPage);
        desplazarAlTop();
      }
    });
    container.appendChild(prevItem);

    // Números de página
    for (let i = 1; i <= totalPaginas; i++) {
      const pageItem = document.createElement("li");
      pageItem.className = "page-item" + (i === paginaActual ? " active" : "");
      pageItem.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      pageItem.addEventListener("click", (e) => {
        e.preventDefault();
        currentPage = i;
        mostrarPagina(currentPage);
        desplazarAlTop();
      });
      container.appendChild(pageItem);
    }

    // Botón siguiente
    const nextItem = document.createElement("li");
    nextItem.className = "page-item" + (paginaActual === totalPaginas ? " disabled" : "");
    nextItem.innerHTML = `<a class="page-link" href="#">&raquo;</a>`;
    nextItem.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentPage < totalPaginas) {
        currentPage++;
        mostrarPagina(currentPage);
        desplazarAlTop();
      }
    });
    container.appendChild(nextItem);
  }

  // Actualiza ambas paginaciones (arriba y abajo)
  function actualizarPaginacion(paginaActual) {
    crearPaginacion(paginaActual, paginationTop);
    crearPaginacion(paginaActual, paginationBottom);
  }

  // Al cambiar de página, subir suavemente al inicio de la cuadrícula
  function desplazarAlTop() {
    const contenedorProductos = document.getElementById("productos");
    window.scrollTo({
      top: contenedorProductos.offsetTop - 80,
      behavior: "smooth"
    });
  }

  // Inicializar paginación
  mostrarPagina(currentPage);
  window.addEventListener("resize", () => mostrarPagina(currentPage));
});
