<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Detalle de un producto de tipo Lamina (relación 1:1 con Producto). */
class Lamina extends Model
{
    protected $table = 'laminas';

    protected $primaryKey = 'producto_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['tamano', 'existencias'];

    protected function casts(): array
    {
        return ['existencias' => 'integer'];
    }

    public function producto(): BelongsTo
    {
        return $this->belongsTo(Producto::class);
    }
}
