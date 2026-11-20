# paginas/compra/

Carrito y cierre del pedido. Entrega **3 (si da tiempo)**. Requiere sesión (`authGuard`).

## Rutas
| Ruta | Página | Frames |
|---|---|---|
| `/carrito` | `carrito-page` | 06, 07 (modal «¿Quieres quitar este taller?») |
| `/pedido/resumen` | `resumen-pedido-page` | 08 |

## Componentes de la zona
- `articulo-carrito`: con cantidad editable y «Quitar» en el carrito; sin estas opciones en el resumen
- `total-pedido`

## Usa de otras carpetas
- `ui/`: `titulo-pagina`, `boton`, `dialogo`
- `core/`: `CarritoService`, `PedidosService`

## Pendiente de diseño
- Pantalla de confirmación tras la reserva (sin pago), o pasarela de pago si se hace la ampliación con Stripe.

**Memoria:** 2.3.4 (compra y control de existencias).
