<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;

/** Producto tal como lo ve la administradora: incluye también las sesiones pasadas y si está publicado. */
class AdminProductoResource extends ProductoResource
{
    public function toArray(Request $request): array
    {
        $datos = parent::toArray($request) + ['publicado' => $this->publicado];

        if ($this->tipo === 'taller-presencial') {
            $datos['sesiones'] = $this->sesiones->map(fn ($sesion) => [
                'id' => $sesion->id,
                'fecha' => $sesion->fecha->toIso8601String(),
                'plazasTotales' => $sesion->plazas_totales,
                'plazasLibres' => $sesion->plazas_libres,
            ])->values();
        }

        return $datos;
    }
}
