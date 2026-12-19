# Casos de prueba

**Caso	Entrada	Resultado esperado	Resultado observado**
**Vacío**
	Envío el formulario dejando los campos Código, Nombre o Categoría vacíos (o llenos solo de espacios) y pulso Agregar.	No se agrega el registro y aparece un mensaje pidiendo completar los campos obligatorios.	El navegador activó el aviso nativo required en los campos vacíos y, al enviar solo espacios, JavaScript mostró "Completa todos los campos de texto."
**Válido**
	Código: COL-01, Nombre: Cadena eslabón fino, Categoría: Collares, Cantidad: 15, Costo unitario: 1200.	Se agrega el insumo a la lista en pantalla con el total calculado ($18000), se limpia el formulario y muestra confirmación.	Se agregó la tarjeta al inventario con el cálculo correcto y apareció el mensaje "Insumo agregado correctamente."
**Inválido (números y caracteres)**
	Cantidad: 0 o -5; además probé escribir letras (abc o la letra e) en Cantidad / Costo unitario y símbolos especiales (@#$) en Código.	Que no permita cantidades o costos menores o iguales a cero, ni caracteres no válidos en campos numéricos o de código.	Con 0 o negativos bloqueó el envío y mostró "La cantidad y el costo deben ser mayores a cero." Al escribir letras en type="number", el navegador bloqueó la mayoría excepto la letra e (notación científica, aunque al enviar falla por NaN), y en Código (type="text") admitió cualquier carácter por no tener restricción de patrón (pattern).
**Repetido**
	Código: ARE-01 (ya existente en el arreglo inicial), Nombre: Gancho repuesto, Categoría: Aretes, Cantidad: 5, Costo unitario: 800.	No se agrega el registro y muestra aviso de que ese código ya existe en el inventario.	Se rechazó el envío mediante .some() y apareció el mensaje "Ese código ya está registrado en el inventario."
**Búsqueda y consumo**
	Escribo dorado en el buscador y luego pulso el botón Usar 1 unidad en ARE-01 (Cantidad: 10, Total: $8000).	Filtra solo las tarjetas que coinciden y al descontar 1 unidad actualiza a Cantidad: 9 y Total: $7200.	El filtro respondió en tiempo real y el botón descontó 1 unidad recalculando el subtotal al instante.

Casos de pruebaExportar a Hojas de cálculo

## Validación del W3C

• HTML (validator.w3.org): sin errores.
• CSS (jigsaw.w3.org/css-validator): sin errores.