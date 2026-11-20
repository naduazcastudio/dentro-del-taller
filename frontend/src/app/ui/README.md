# ui/

**Piezas visuales genéricas** que se reutilizan en toda la app.
No saben nada de talleres, pedidos ni usuarios: reciben datos por `input` y emiten eventos por `output`.

> Pregunta para saber si algo va aquí: ¿podría usarlo en otra web que no fuera de talleres? Si la respuesta es sí, va en `ui/`.

## Qué hay dentro

### Botones
- `boton`: directiva sobre `<button>` o `<a>`, con las variantes primaria y secundaria
- `boton-icono`: botón redondo con solo un icono, siempre con `aria-label`
- `boton-flotante`: el «+» de «Añadir nuevo» (admin)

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
- `icono`, `insignia`, `avatar`, `valoracion` (estrellas), `tabla`

## Reglas
- **Se crean cuando una página las necesita por primera vez**, no todas al principio.
- No importan nada de `core/`, `layout/` ni `paginas/`.
- La accesibilidad se resuelve aquí una vez y la heredan todas las páginas: foco visible, etiquetas y contraste.

**Figma:** componentes de la biblioteca (Botón / Primario, Campo…).
**Memoria:** 2.1.9 (aplicación de la guía en el desarrollo), 2.3.9 (accesibilidad).
