<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Detalle de un producto de tipo TallerPresencial (relación 1:1 con Producto). */
class TallerPresencial extends Model
{
    protected $table = 'talleres_presenciales';

    protected $primaryKey = 'producto_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['duracion_horas', 'tematica', 'lugar', 'material_incluido', 'edad_minima', 'edad_maxima', 'que_aprenderas'];

    protected function casts(): array
    {
        return ['duracion_horas' => 'float', 'material_incluido' => 'boolean'];
    }

    public function producto(): BelongsTo
    {
        return $this->belongsTo(Producto::class);
    }
}
