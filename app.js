const insumos = [
  { codigo: "ARE-01", nombre: "Gancho pescador dorado", categoria: "Aretes", cantidad: 10, costo: 800 },
  { codigo: "ARE-02", nombre: "Broche pico de loro dorado-acero", categoria: "Aretes", cantidad: 10, costo: 2000 },
  { codigo: "ARE-03", nombre: "Dije margarita dorada", categoria: "Aretes", cantidad: 5, costo: 1000 },
  { codigo: "ARE-04", nombre: "Argollas doradas 6mm", categoria: "Aretes", cantidad: 10, costo: 100 },
  { codigo: "ARE-05", nombre: "Tira murano", categoria: "Aretes", cantidad: 100, costo: 2000 },
  { codigo: "ARE-06", nombre: "Topo", categoria: "Aretes", cantidad: 100, costo: 3000 }
];

const formInsumo = document.getElementById("form-insumo");
const buscador = document.getElementById("buscador");
const listaInsumos = document.getElementById("lista-insumos");
const mensajeForm = document.getElementById("mensaje-form");

function calcularPrecio(precioUnitario, cantidad) {
  return precioUnitario * cantidad;
}

function renderizarInsumos(lista) {
  listaInsumos.replaceChildren();

  lista.forEach(function (insumo) {
    const item = document.createElement("li");
    const subtotal = calcularPrecio(insumo.costo, insumo.cantidad);

    const titulo = document.createElement("strong");
    titulo.textContent = insumo.nombre + " (" + insumo.codigo + ")";

    const detalle = document.createElement("p");
    detalle.textContent = "Categoría: " + insumo.categoria + " | Cantidad: " + insumo.cantidad + " | Costo c/u: $" + insumo.costo + " | Total: $" + subtotal;

    const botonUsar = document.createElement("button");
    botonUsar.type = "button";
    botonUsar.textContent = "Usar 1 unidad";
    botonUsar.dataset.codigo = insumo.codigo;

    item.appendChild(titulo);
    item.appendChild(detalle);
    item.appendChild(botonUsar);
    listaInsumos.appendChild(item);
  });
}

renderizarInsumos(insumos);

formInsumo.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = document.getElementById("codigo").value.trim().toUpperCase();
  const nombre = document.getElementById("nombre").value.trim();
  const categoria = document.getElementById("categoria").value.trim();
  const cantidad = Number(document.getElementById("cantidad").value);
  const costo = Number(document.getElementById("costo").value);

  if (codigo === "" || nombre === "" || categoria === "") {
    mensajeForm.textContent = "Completa todos los campos de texto.";
    return;
  }

  if (cantidad <= 0 || costo <= 0 || Number.isNaN(cantidad) || Number.isNaN(costo)) {
    mensajeForm.textContent = "La cantidad y el costo deben ser mayores a cero.";
    return;
  }

  const yaExiste = insumos.some(function (item) {
    return item.codigo === codigo;
  });

  if (yaExiste) {
    mensajeForm.textContent = "Ese código ya está registrado en el inventario.";
    return;
  }

  insumos.push({ codigo, nombre, categoria, cantidad, costo });
  mensajeForm.textContent = "Insumo agregado correctamente.";
  formInsumo.reset();
  renderizarInsumos(insumos);
});
buscador.addEventListener("input", function () {
  const texto = buscador.value.trim().toLowerCase();

  const filtrados = insumos.filter(function (item) {
    return (
      item.nombre.toLowerCase().includes(texto) ||
      item.categoria.toLowerCase().includes(texto) ||
      item.codigo.toLowerCase().includes(texto)
    );
  });

  renderizarInsumos(filtrados);
});

listaInsumos.addEventListener("click", function (evento) {
  if (evento.target.tagName === "BUTTON") {
    const codigoSeleccionado = evento.target.dataset.codigo;
    const insumoEncontrado = insumos.find(function (item) {
      return item.codigo === codigoSeleccionado;
    });

    if (insumoEncontrado && insumoEncontrado.cantidad > 0) {
      insumoEncontrado.cantidad = insumoEncontrado.cantidad - 1;
      renderizarInsumos(insumos);
    }
  }
});