<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Detalle de un producto de tipo TallerEnLinea (relación 1:1 con Producto). */
class TallerEnLinea extends Model
{
    protected $table = 'talleres_en_linea';

    protected $primaryKey = 'producto_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['duracion_horas', 'nivel', 'tematica'];

    protected function casts(): array
    {
        return ['duracion_horas' => 'float'];
    }

    public function producto(): BelongsTo
    {
        return $this->belongsTo(Producto::class);
    }
}
