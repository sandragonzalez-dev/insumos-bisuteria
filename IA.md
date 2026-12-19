# Registro de IA

**Reglas que seguí: compartí solo el fragmento necesario, sin datos personales ni contraseñas, y apliqué solo lo que puedo explicar.**

# Sugerencia 1 · Paleta de colores y tipografía en estilos.css

**• Herramienta usada: Asistente de IA (Gemini).**
• Pedí los códigos hexadecimales a partir de las muestras de color del logo de la marca: "Margarita Triste" y recomendaciones sobre cómo distribuirlos y alinear los campos del formulario en CSS.

**• Fragmento propuesto:**css

body {
  background-color: #EAE0D2;
  color: #241412;
}

header,
footer {
  background-color: #C8B6C8;
}

#registro,
#inventario {
  background-color: #F6F2EE;
}

#boton-agregar {
  background-color: #7E5A7B;
  color: #F6F2EE;
}
**• Explicación IA:** Define una paleta cálida y con buen contraste usando crema para el fondo general, lavanda para el encabezado y pie de página, marfil para las tarjetas y malva para el botón principal, combinando tipografía serif en títulos y sans-serif en formularios.

**• Decisión: aceptada con cambios**
• Motivo: Mantuve los colores propuestos y ajusté manualmente los bordes redondeados (border-radius) y la alineación vertical en bloque de los label e input.
• Cómo lo comprobé: Probé el contraste y la distribución visual en Google Chrome tanto en vista de escritorio (1280 px) como en vista móvil (375 px).

# Sugerencia 2 · Revisión de estructura semántica en index.html y sintaxis en estilos.css

**• Herramienta usada: Asistente de IA (Gemini).**
•Pedí revisar mi código escrito a mano para detectar etiquetas sin cerrar, atributos for/id desajustados y errores de sintaxis en CSS antes de validar en el W3C.
**• Fragmento propuesto:html**
<link rel="icon" href="data:,">

#boton-agregar {
  cursor: pointer;
}

#boton-agregar:hover {
  background-color: #5C435A;
}

**• Explicación IA:** Corrige el cierre de llave faltante antes de la pseudoclase :hover en CSS y agrega un ícono vacío en el <head> del HTML para evitar que el navegador busque un favicon.ico inexistente.
**• Decisión: aceptada con cambios**
• Motivo: Aplicaba directamente a los errores puntuales que tenía mi archivo (como un cierre </footer> mal escrito, un id duplicado y comentarios HTML dentro del CSS).
• Cómo lo comprobé: Verifiqué que el panel de Problemas de VS Code quedara en 0, revisé en Chrome DevTools que desaparecieran las advertencias y validé ambos archivos en los validadores del W3C.

# Sugerencia 3 · Renderizado seguro y eventos dinámicos en app.js

**• Herramienta usada: Asistente de IA (Gemini).**
• Pedí guía para estructurar el arreglo inicial de 6 insumos, pintar las tarjetas de forma segura sin innerHTML, filtrar en tiempo real y validar el formulario.

**• Fragmento propuesto:javascript**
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
**• Explicación IA:** Limpia el contenedor con replaceChildren(), recorre el arreglo con .forEach() y construye cada tarjeta y botón usando únicamente createElement y textContent, guardando el código del insumo en dataset.codigo para descontar unidades mediante delegación de eventos.
**• Decisión: aceptada con cambios**
• Motivo: Adapté la lógica a mis propios insumos de bisutería con códigos por categoría (ARE-01 a ARE-06) y la conecté con mi función calcularPrecio.
• Cómo lo comprobé: Ejecuté en el navegador los cuatro casos de prueba obligatorios (vacío, válido, inválido y repetido), el filtro en tiempo real y el botón de consumo de unidades.