# Bitácora de depuración

## Error 1 · Advertencia de recurso no encontrado en DevTools (favicon.ico)

**• Síntoma: qué esperabas:** Al abrir index.html en Google Chrome e inspeccionar la página, esperaba que la consola y la pestaña de recursos cargaran limpias sin advertencias de archivos faltantes.
**• Síntoma: qué observaste:** En Chrome DevTools (F12 → pestaña Sources) apareció una advertencia indicando que no se encontraba un recurso solicitado por el navegador.
**• Pasos para reproducir:**
	1. Abrir index.html en Google Chrome.
	2. Abrir DevTools con F12 y entrar a la pestaña Sources.
	3. Recargar la página con F5 y revisar los avisos de carga.
**• Mensaje o evidencia antes:**
No resource with given URL found (al intentar cargar automáticamente favicon.ico desde la raíz del proyecto).
**• Hipótesis:** El navegador solicita por defecto un ícono de pestaña (favicon.ico) cuando no se especifica ninguno en el documento HTML, generando el aviso al no existir el archivo en la carpeta.
**• Cambio realizado:** En index.html (dentro de la etiqueta <head>, línea 7), agregué <link rel="icon" href="data:,"> para definir un ícono vacío válido.
**• Evidencia después:** Al recargar la página con F5, el aviso No resource with given URL found desapareció por completo en DevTools (Sources y Console).
• Caso que confirma la corrección: Apertura y recarga de index.html en Chrome con DevTools abierto sin advertencias de recursos pendientes.

## Error 2 · Estilos de margen y estado :hover ignorados en CSS

**• Síntoma: qué esperabas:** Que el título principal (h1) aplicara su margen inferior y que el botón Agregar (#boton-agregar) cambiara de color al pasar el cursor por encima.
• Síntoma: qué observaste: El margen de h1 aparecía tachado en el inspector y el efecto :hover del botón no se activaba.
**• Pasos para reproducir:**
	1. Abrir index.html en Google Chrome y presionar F12.
	2. Seleccionar <h1> o #boton-agregar en la pestaña Elements.
	3. Revisar las reglas aplicadas en el panel lateral Styles.
**• Mensaje o evidencia antes:**
En Elements → Styles aparecía el ícono amarillo de advertencia (Invalid property value) junto a margin-bottom: 1rem;2rem; y la regla #boton-agregar:hover no se mostraba activa por quedar dentro del bloque anterior sin llave de cierre.
**• Hipótesis:** Un valor duplicado en h1 y una llave } faltante antes de #boton-agregar:hover estaban rompiendo la lectura de esas reglas en estilos.css.
**• Cambio realizado:** En estilos.css, eliminé el valor sobrante 2rem; en la regla h1 (línea 34) y cerré correctamente la llave } de #boton-agregar antes de declarar #boton-agregar:hover { background-color: #5C435A; } (líneas 131–135).
**• Evidencia después:** En Elements → Styles la propiedad margin-bottom: 1rem; quedó activa sin advertencias, el panel Problemas de VS Code pasó a 0 errores y el botón cambió a #5C435A al pasar el cursor.
**• Caso que confirma la corrección:** Inspección en DevTools (1280 px y 375 px) y validación de estilos.css en el W3C CSS Validation Service sin errores.