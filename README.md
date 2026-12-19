# Margarita Triste - Inventario de Insumos de Bisutería

By: Sandra Milena González Echeverri

## El caso

### Persona usuaria

Una artesana que tiene un emprendimiento de aretes y collares hechos a mano con insumos de bisutería y resina, y que hoy necesita controlar el inventario de materiales para calcular el costo real de sus piezas personalizadas por encargo.

### Necesidad

El aplicativo web permite registrar y consultar los insumos de bisutería comprados para el taller, calculando automáticamente el costo total invertido en cada material (cantidad × costo unitario) y descontando las unidades que se utilizan en el proceso de elaboración.

### Las dos tareas

1. Registrar nuevas compras de insumos de bisutería con su código único, nombre, categoría, cantidad y costo unitario.
2. Encontrar insumos existentes mediante el filtro en tiempo real y descontar unidades utilizadas para actualizar el inventario y el valor invertido.

## Cómo abrir y usar la página

Puedes ingresar directamente desde el enlace publicado en GitHub Pages o abrir el archivo index.html con doble clic en cualquier navegador web moderno:

1. Para registrar un insumo: Completa los campos de la sección Registro (Código, Nombre, Categoría, Cantidad y Costo unitario) y pulsa el botón Agregar.
2. Para consultar y descontar inventario: Escribe en el campo Buscar de la sección Inventario para filtrar por nombre, categoría o código, y pulsa el botón Usar 1 unidad en cada tarjeta cuando gastes material.

## Limitaciones conocidas

• Los datos se mantienen únicamente en la memoria temporal del navegador durante la sesión activa (al recargar la página se restauran los 6 insumos ficticios iniciales).
• El campo Código admite texto libre sin restricción de formato específico más allá de evitar duplicados.

## Estado de publicación

• Publicada en GitHub Pages: https://sandragonzalez-dev.github.io/insumos-bisuteria/

## Uso de IA

Usé un asistente de IA como apoyo para ajustar la paleta de colores, revisar sintaxis de HTML/CSS y estructurar la lógica en JavaScript; el detalle está en IA.md.

## Comprobación

• Casos de prueba: PRUEBAS.md
• Bitácora de depuración: BITACORA.md