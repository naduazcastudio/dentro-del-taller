# ui/

**Piezas visuales genéricas** que se reutilizan en toda la app.
No saben nada de talleres, pedidos ni usuarios: reciben datos por `input` y emiten eventos por `output`.

> Pregunta para saber si algo va aquí: ¿podría usarlo en otra web que no fuera de talleres? Si la respuesta es sí, va en `ui/`.

## Qué hay dentro

### Botones
- `boton`: directiva sobre `<button>` o `<a>` con texto, con las variantes primaria y secundaria
- `boton-icono`: botón redondo con solo un icono, siempre con `aria-label`
  - Usos: volver (←), carrito, menú, reproducir lección (▷), guardar
  - El `aria-label` dice qué hace **y sobre qué**: «Reproducir lección 2: El color», no solo «Reproducir»
  - Guardar es un botón que se activa y se desactiva: lleva `aria-pressed` y cambia de icono (lleno o vacío), no solo de color
  - Variantes (`variante`): `relleno` (por defecto, círculo de color con el icono encima) y `contorno` (solo borde e icono)
  - Tonos (`tono`): `acento` (amarillo, por defecto), `exito` (verde) y `error` (rosa). Aprobar y rechazar reseñas usan `contorno` con `exito` y `error`
  - Foco visible con `:focus-visible` y animación desactivada con `prefers-reduced-motion`
- `boton-flotante`: el «+» de «Añadir nuevo» (admin). **Usa `boton-icono` por dentro** y solo añade lo suyo: posición fija, tamaño mayor y sombra. `aria-label` concreto: «Añadir taller»

#### Cuándo un círculo amarillo NO es un botón
Si todo el bloque ya es clicable, el icono de dentro es decorativo: se usa `icono`, no `boton-icono`. Así no hay dos elementos clicables uno dentro del otro.
- El «+» de `subir-imagen`: lo clicable es toda la zona (el `<input type="file">` y su etiqueta)
- El ▷ de una lección, si toda la fila es una `fila-navegable`

El círculo amarillo es un estilo compartido (clase o *mixin* de Sass, p. ej. `circulo-destacado`), no un componente: lo usan `boton-icono`, `subir-imagen` e `insignia`.

### Formularios
- `campo`: texto, correo y contraseña (con la opción de mostrarla)
- `desplegable`
- `interruptor`
- `subir-imagen`

### Estructura y navegación
- `titulo-pagina`: antetítulo + título
- `titulo-seccion`
- `pestanas`
- `barra-busqueda`: buscador + botón de filtros
- `grupo-etiquetas` y `etiqueta`: selección única, con `aria-pressed`
- `fila-navegable`: título + subtítulo + flecha «Abrir»

### Capas superpuestas
- `dialogo` y `hoja-inferior`: montados sobre Angular CDK, que gestiona el foco y la tecla Escape

### Pequeñas piezas
- `icono`, `avatar`, `valoracion` (estrellas), `tabla`
- `insignia`: contador (p. ej. el «2» del círculo amarillo). No es un botón. El número solo no basta para un lector de pantalla: lleva un texto accesible que diga qué cuenta («2 reseñas pendientes»)

## Reglas
- **Se crean cuando una página las necesita por primera vez**, no todas al principio.
- No importan nada de `core/`, `layout/` ni `pages/`.
- La accesibilidad se resuelve aquí una vez y la heredan todas las páginas: foco visible, etiquetas y contraste.

**Figma:** componentes de la biblioteca (Botón / Primario, Campo…).
**Memoria:** 2.1.9 (aplicación de la guía en el desarrollo), 2.3.9 (accesibilidad).
