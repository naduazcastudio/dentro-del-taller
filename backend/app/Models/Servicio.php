<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Detalle de un producto de tipo Servicio (relación 1:1 con Producto). */
class Servicio extends Model
{
    protected $table = 'servicios';

    protected $primaryKey = 'producto_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['area', 'incluye', 'plazo', 'formato'];

    public function producto(): BelongsTo
    {
        return $this->belongsTo(Producto::class);
    }
}
