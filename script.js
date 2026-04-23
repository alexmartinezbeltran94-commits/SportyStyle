let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

function guardarCarrito() {
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarContador() {
  const contador = document.getElementById("contadorCarrito");
  if (contador) {
    contador.textContent = carrito.length;
  }
}

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito");
  const totalTexto = document.getElementById("total");

  if (!contenedor || !totalTexto) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>El carrito está vacío.</p>";
    totalTexto.textContent = "";
    actualizarContador();
    return;
  }

  let html = "<ul>";
  let total = 0;

  carrito.forEach((producto) => {
    html += `<li>${producto.nombre} - $${producto.precio}</li>`;
    total += producto.precio;
  });

  html += "</ul>";
  contenedor.innerHTML = html;
  totalTexto.textContent = "Total de la compra: $" + total;
  actualizarContador();
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  guardarCarrito();
  mostrarCarrito();
}

function iniciarSesion() {
  sessionStorage.setItem("usuario", "Alex");
  const welcomeMsg = document.getElementById("welcomeMsg");
  if (welcomeMsg) {
    welcomeMsg.textContent = "Bienvenido, Alex";
  }
}

function cerrarSesion() {
  sessionStorage.removeItem("usuario");
  sessionStorage.removeItem("carrito");
  carrito = [];
  mostrarCarrito();

  const welcomeMsg = document.getElementById("welcomeMsg");
  const mensajeCompra = document.getElementById("mensajeCompra");

  if (welcomeMsg) {
    welcomeMsg.textContent = "Usuario no autenticado";
  }

  if (mensajeCompra) {
    mensajeCompra.textContent = "";
  }
}

window.onload = function () {
  const formPago = document.getElementById("formPago");
  const usuario = sessionStorage.getItem("usuario");
  const welcomeMsg = document.getElementById("welcomeMsg");

  if (usuario && welcomeMsg) {
    welcomeMsg.textContent = "Bienvenido, " + usuario;
  }

  if (formPago) {
    formPago.addEventListener("submit", function (e) {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const direccion = document.getElementById("direccion").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const mensajeCompra = document.getElementById("mensajeCompra");

      if (!nombre || !direccion || !correo || !telefono) {
        mensajeCompra.style.color = "red";
        mensajeCompra.textContent = "Todos los campos son obligatorios.";
        return;
      }

      if (!correo.includes("@")) {
        mensajeCompra.style.color = "red";
        mensajeCompra.textContent = "El correo electrónico no es válido.";
        return;
      }

      if (!/^[0-9]+$/.test(telefono)) {
        mensajeCompra.style.color = "red";
        mensajeCompra.textContent = "El teléfono debe contener solo números.";
        return;
      }

      if (carrito.length === 0) {
        mensajeCompra.style.color = "red";
        mensajeCompra.textContent = "Debes agregar al menos un producto al carrito.";
        return;
      }

      const total = carrito.reduce((acc, p) => acc + p.precio, 0);

      mensajeCompra.style.color = "green";
      mensajeCompra.textContent = `Gracias por tu compra. Pedido confirmado por $${total}.`;

      carrito = [];
      guardarCarrito();
      mostrarCarrito();
      formPago.reset();
    });
  }

  mostrarCarrito();
};