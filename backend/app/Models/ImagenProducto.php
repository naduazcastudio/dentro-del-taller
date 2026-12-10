<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class ImagenProducto extends Model
{
    protected $table = 'imagenes_producto';

    public $timestamps = false;

    protected $fillable = ['ruta', 'texto_alternativo', 'orden'];

    /**
     * Dirección completa de la imagen para el frontend.
     * Las imágenes subidas desde el panel guardan solo la ruta dentro del disco «public»
     * (productos/7/abeto.webp); si la ruta ya es una URL completa, se deja tal cual.
     */
    public function url(): string
    {
        return str_starts_with($this->ruta, 'http') ? $this->ruta : Storage::disk('public')->url($this->ruta);
    }

    /** Borra el archivo del disco (solo si se subió desde el panel). */
    public function borrarArchivo(): void
    {
        if (! str_starts_with($this->ruta, 'http')) {
            Storage::disk('public')->delete($this->ruta);
        }
    }
}
