# paginas/cuenta/

Área personal del cliente. Requiere sesión (`authGuard`). Se carga con *lazy loading*.

## Rutas
`mi-cuenta-page` contiene las pestañas. **Cada pestaña es una ruta hija**, así tiene su propia URL y funciona el botón Atrás.

| Ruta | Qué muestra | Frames | Entrega |
|---|---|---|---|
| `/mi-cuenta/resumen` | Próxima reserva, «Continúa donde lo dejaste» | 16 | 3 |
| `/mi-cuenta/biblioteca` | Talleres y proyectos, bloqueados hasta que se compran | 17 | 3 (si da tiempo) |
| `/mi-cuenta/pedidos` | Pedidos y su seguimiento | 18 | 4 |
| `/mis-datos` | Perfil, consentimiento comercial, borrar cuenta | 10 | 4 |
| `/guardados` | Productos guardados | 11 | ⚠️ a decidir |
| `/notificaciones` | Avisos leídos y no leídos | 12 | ⚠️ a decidir |

## Componentes de la zona
- `tarjeta-reserva`, `taller-bloqueado`, `tarjeta-pedido`, `seguimiento-pedido`
- `elemento-guardado`, `notificacion` (si se incluyen)

## Pendiente de diseño
- **Reproductor de lecciones**, al abrir un taller desde la biblioteca. Es imprescindible para el objetivo de los vídeos protegidos.

**Memoria:** 2.3.5 (biblioteca y vídeos protegidos), 2.3.8 (privacidad).
