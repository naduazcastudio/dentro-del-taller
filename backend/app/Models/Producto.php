<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * Producto del catálogo: taller en línea, taller presencial, lámina o servicio.
 * Los datos comunes están aquí; los de cada tipo, en su modelo de detalle.
 */
class Producto extends Model
{
    protected $table = 'productos';

    protected $fillable = ['tipo', 'slug', 'titulo', 'resumen', 'descripcion', 'precio', 'publicado'];

    protected function casts(): array
    {
        return [
            'precio' => 'decimal:2',
            'publicado' => 'boolean',
        ];
    }

    /** Las URLs usan el slug en lugar del id: /api/productos/stop-motion-en-familia */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function imagenes(): HasMany
    {
        return $this->hasMany(ImagenProducto::class)->orderBy('orden');
    }

    public function tallerEnLinea(): HasOne
    {
        return $this->hasOne(TallerEnLinea::class);
    }

    public function tallerPresencial(): HasOne
    {
        return $this->hasOne(TallerPresencial::class);
    }

    public function lamina(): HasOne
    {
        return $this->hasOne(Lamina::class);
    }

    public function servicio(): HasOne
    {
        return $this->hasOne(Servicio::class);
    }

    /** Sesiones de un taller presencial (vacío en el resto de tipos). */
    public function sesiones(): HasMany
    {
        return $this->hasMany(Sesion::class)->orderBy('fecha');
    }

    /** Solo los productos visibles en el catálogo público. */
    public function scopePublicados(Builder $query): void
    {
        $query->where('publicado', true);
    }

    /**
     * Temáticas de los talleres (en línea y presenciales). Es la lista válida en toda la API.
     * Si se añade una, hay que añadirla también en el frontend (TEMATICAS en producto.ts).
     */
    public const TEMATICAS = [
        'animacion-2d',
        'stop-motion',
        'diseno',
        'ar-videojuegos',
        'juegos-de-mesa',
        'electronica-creativa',
        'programacion',
        'design-fiction',
        'ia-etica',
    ];

    /** Relaciones que hay que cargar para devolver el producto completo. */
    public const RELACIONES = ['imagenes', 'tallerEnLinea', 'tallerPresencial', 'lamina', 'servicio', 'sesiones'];
}
