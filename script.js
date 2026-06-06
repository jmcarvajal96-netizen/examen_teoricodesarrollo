let carrito = [];

function formatearPrecio(valor) {
  return valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });
}

function agregarProducto(nombre, precio) {
  const productoExistente = carrito.find((producto) => producto.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });
  }

  mostrarCarrito();
  calcularTotal();

  Swal.fire({
    icon: "success",
    title: "Producto agregado correctamente",
    text: nombre + " fue agregado al carrito.",
    confirmButtonText: "Aceptar",
    timer: 1800,
    timerProgressBar: true
  });
}

function eliminarProducto(nombre) {
  carrito = carrito.filter((producto) => producto.nombre !== nombre);
  mostrarCarrito();
  calcularTotal();
}

function vaciarCarrito() {
  if (carrito.length === 0) {
    Swal.fire({
      icon: "info",
      title: "Carrito vacio",
      text: "No hay productos para eliminar.",
      confirmButtonText: "Aceptar"
    });
    return;
  }

  Swal.fire({
    icon: "warning",
    title: "Vaciar carrito",
    text: "Desea eliminar todos los productos?",
    showCancelButton: true,
    confirmButtonText: "Si",
    cancelButtonText: "No",
    confirmButtonColor: "#dc3545"
  }).then((resultado) => {
    if (resultado.isConfirmed) {
      carrito = [];
      mostrarCarrito();
      calcularTotal();

      Swal.fire({
        icon: "success",
        title: "Carrito vaciado",
        text: "Todos los productos fueron eliminados.",
        confirmButtonText: "Aceptar"
      });
    }
  });
}

function calcularTotal() {
  const total = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.cantidad;
  }, 0);

  const cantidad = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.cantidad;
  }, 0);

  document.getElementById("totalCarrito").textContent = formatearPrecio(total);
  document.getElementById("cantidadTotal").textContent = cantidad;
}

function mostrarCarrito() {
  const tablaCarrito = document.getElementById("tablaCarrito");
  tablaCarrito.innerHTML = "";

  if (carrito.length === 0) {
    tablaCarrito.innerHTML = `
      <tr id="carritoVacio">
        <td colspan="5" class="text-center text-muted py-4">No hay productos en el carrito.</td>
      </tr>
    `;
    return;
  }

  carrito.forEach((producto) => {
    const subtotal = producto.precio * producto.cantidad;
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${producto.nombre}</td>
      <td>${formatearPrecio(producto.precio)}</td>
      <td><span class="badge text-bg-primary cantidad-badge">${producto.cantidad}</span></td>
      <td>${formatearPrecio(subtotal)}</td>
      <td>
        <button class="btn btn-outline-danger btn-sm" onclick="eliminarProducto('${producto.nombre}')">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;

    tablaCarrito.appendChild(fila);
  });
}

calcularTotal();
