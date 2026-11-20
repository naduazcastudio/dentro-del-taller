# paginas/

**Una subcarpeta por zona de la app.** Cada una tiene sus páginas (componentes asociados a una ruta) y los componentes que solo se usan en esa zona.

```
paginas/
  catalogo/   → portada y listado de productos
  ficha/      → detalle de un producto
  compra/     → carrito y resumen del pedido
  acceso/     → entrar, registro, recuperar contraseña
  cuenta/     → área personal del cliente
  admin/      → panel de la administradora
```

## Página vs. componente
- **Página** (`…-page`): es la única de su zona que tiene **estado**. Pide los datos a los servicios, los guarda y los reparte.
- **Componentes de la zona**: no tienen estado. Reciben datos por `input` y avisan por `output`.

## Reglas
- Una página no importa nada de otra carpeta de `paginas/`.
- Si un componente empieza a usarse en dos zonas, se mueve a `ui/`.
- Las zonas grandes (`cuenta`, `admin`) se cargan con *lazy loading*.

**Memoria:** 2.3.3 a 2.3.8 (un apartado por funcionalidad).
