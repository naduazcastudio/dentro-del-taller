<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Una fecha concreta de un taller presencial, con sus propias plazas. */
class Sesion extends Model
{
    protected $table = 'sesiones';

    protected $fillable = ['fecha', 'plazas_totales', 'plazas_libres'];

    protected function casts(): array
    {
        return [
            'fecha' => 'datetime',
            'plazas_totales' => 'integer',
            'plazas_libres' => 'integer',
        ];
    }

    public function producto(): BelongsTo
    {
        return $this->belongsTo(Producto::class);
    }
}
