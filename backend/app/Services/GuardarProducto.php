<?php

namespace App\Services;

use App\Models\Producto;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Crea o actualiza un producto con su detalle (y sus sesiones) en una sola transacción:
 * si algo falla a mitad, no queda un producto a medias en la base de datos.
 */
class GuardarProducto
{
    public function __invoke(array $datos, ?Producto $producto = null): Producto
    {
        return DB::transaction(function () use ($datos, $producto) {
            $tipo = $producto?->tipo ?? $datos['tipo'];

            $base = [
                'titulo' => $datos['titulo'],
                'resumen' => $datos['resumen'],
                'descripcion' => $datos['descripcion'],
                'precio' => $datos['precio'],
            ];
            if (array_key_exists('publicado', $datos)) {
                $base['publicado'] = $datos['publicado'];
            }

            if ($producto) {
                $producto->update($base);
            } else {
                $producto = Producto::create($base + ['tipo' => $tipo, 'slug' => $this->slugUnico($datos['titulo'])]);
            }

            match ($tipo) {
                'taller-en-linea' => $producto->tallerEnLinea()->updateOrCreate([], [
                    'duracion_horas' => $datos['duracionHoras'],
                    'nivel' => $datos['nivel'],
                    'tematica' => $datos['tematica'],
                ]),
                'taller-presencial' => $this->guardarPresencial($producto, $datos),
                'lamina' => $producto->lamina()->updateOrCreate([], [
                    'tamano' => $datos['tamano'],
                    'existencias' => $datos['existencias'],
                ]),
                'servicio' => $producto->servicio()->updateOrCreate([], Arr::only($datos, ['area', 'incluye', 'plazo', 'formato'])),
            };

            return $producto->load(Producto::RELACIONES);
        });
    }

    private function guardarPresencial(Producto $producto, array $datos): void
    {
        $producto->tallerPresencial()->updateOrCreate([], [
            'duracion_horas' => $datos['duracionHoras'],
            'tematica' => $datos['tematica'],
            'lugar' => $datos['lugar'],
            'material_incluido' => $datos['materialIncluido'],
            'edad_minima' => $datos['edadMinima'] ?? null,
            'edad_maxima' => $datos['edadMaxima'] ?? null,
            'que_aprenderas' => $datos['queAprenderas'] ?? null,
        ]);

        $existentes = $producto->sesiones()->get()->keyBy('id');
        $conservadas = [];

        foreach ($datos['sesiones'] as $dato) {
            $sesion = isset($dato['id']) ? $existentes->get($dato['id']) : null;

            if ($sesion) {
                // Si cambian las plazas totales, las libres cambian en la misma cantidad
                // (así se respetan las plazas que ya estén reservadas).
                $diferencia = $dato['plazasTotales'] - $sesion->plazas_totales;
                $sesion->update([
                    'fecha' => $dato['fecha'],
                    'plazas_totales' => $dato['plazasTotales'],
                    'plazas_libres' => max(0, $sesion->plazas_libres + $diferencia),
                ]);
                $conservadas[] = $sesion->id;
            } else {
                $nueva = $producto->sesiones()->create([
                    'fecha' => $dato['fecha'],
                    'plazas_totales' => $dato['plazasTotales'],
                    'plazas_libres' => $dato['plazasTotales'],
                ]);
                $conservadas[] = $nueva->id;
            }
        }

        // Las sesiones que ya no aparecen en el formulario se eliminan.
        $producto->sesiones()->whereNotIn('id', $conservadas)->delete();
    }

    private function slugUnico(string $titulo): string
    {
        $base = Str::slug($titulo) ?: 'producto';
        $slug = $base;
        $n = 2;
        while (Producto::where('slug', $slug)->exists()) {
            $slug = "{$base}-{$n}";
            $n++;
        }

        return $slug;
    }
}
