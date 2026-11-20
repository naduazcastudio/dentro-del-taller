# src/app

Código de la aplicación Angular "Dentro del taller".

## Estructura

| Carpeta | Qué contiene | Puede usar |
|---|---|---|
| `core/` | Lógica y datos: modelos, servicios, guards e interceptores 
| `ui/` | Piezas visuales genéricas (botones, campos, iconos…) 
| `layout/` | El marco de la app: cabecera y menú lateral | `ui/`, `core/` |
| `paginas/` | Una subcarpeta por zona de la app, con sus rutas y componentes propios | `layout/`, `ui/`, `core/` |

## Regla de dependencias

```
paginas  →  layout  →  ui
    ↘          ↘
          core
```

- Las flechas indican quién puede importar a quién.
- `ui/` no importa nada de las demás carpetas: sus componentes reciben los datos por `input` y avisan de lo que pasa por `output`.
- Ninguna página importa nada de otra página. Si dos páginas necesitan lo mismo, se sube a `ui/` (si es visual) o a `core/` (si es lógica o datos).

## Convenciones

- Nombres de carpetas y archivos en minúsculas y con guiones: `tarjeta-catalogo/`, `boton-icono/`.
- Cada componente va en su propia carpeta, con sus archivos `.ts`, `.html` y `.scss`.
- Componentes *standalone*.
