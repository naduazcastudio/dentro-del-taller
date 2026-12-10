<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Convierte un producto y su detalle en el JSON que espera Angular.
 * Devuelve los campos en camelCase y «aplanados», con la misma forma que
 * el modelo Producto del frontend (src/app/core/models/producto.ts).
 */
class ProductoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $base = [
            'id' => $this->id,
            'tipo' => $this->tipo,
            'slug' => $this->slug,
            'titulo' => $this->titulo,
            'resumen' => $this->resumen,
            'descripcion' => $this->descripcion,
            'imagenes' => $this->imagenes->map(fn ($imagen) => [
                'id' => $imagen->id,
                // Dirección completa (http://…/storage/productos/7/abeto.webp).
                'ruta' => $imagen->url(),
                'textoAlternativo' => $imagen->texto_alternativo,
            ])->values(),
            'precio' => (float) $this->precio,
        ];

        return $base + match ($this->tipo) {
            'taller-en-linea' => [
                'duracionHoras' => $this->tallerEnLinea?->duracion_horas,
                'nivel' => $this->tallerEnLinea?->nivel,
                'tematica' => $this->tallerEnLinea?->tematica,
            ],
            'taller-presencial' => [
                'sesiones' => $this->sesiones
                    ->filter(fn ($sesion) => $sesion->fecha->isFuture())
                    ->map(fn ($sesion) => [
                        'id' => $sesion->id,
                        'fecha' => $sesion->fecha->toIso8601String(),
                        'plazasTotales' => $sesion->plazas_totales,
                        'plazasLibres' => $sesion->plazas_libres,
                    ])->values(),
                'duracionHoras' => $this->tallerPresencial?->duracion_horas,
                'tematica' => $this->tallerPresencial?->tematica,
                'lugar' => $this->tallerPresencial?->lugar,
                'materialIncluido' => $this->tallerPresencial?->material_incluido,
                'edadMinima' => $this->tallerPresencial?->edad_minima,
                'edadMaxima' => $this->tallerPresencial?->edad_maxima,
                'queAprenderas' => $this->tallerPresencial?->que_aprenderas,
            ],
            'lamina' => [
                'tamano' => $this->lamina?->tamano,
                'existencias' => $this->lamina?->existencias,
            ],
            'servicio' => [
                'area' => $this->servicio?->area,
                'incluye' => $this->servicio?->incluye,
                'plazo' => $this->servicio?->plazo,
                'formato' => $this->servicio?->formato,
            ],
            default => [],
        };
    }
}
