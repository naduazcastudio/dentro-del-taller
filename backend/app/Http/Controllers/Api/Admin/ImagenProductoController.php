<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminProductoResource;
use App\Models\ImagenProducto;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Imágenes de un producto desde el panel de administración.
 * La primera imagen (orden más bajo) es la principal: la que se ve en la tarjeta del catálogo.
 * Todas las acciones devuelven el producto completo, para que el panel se actualice de una vez.
 */
class ImagenProductoController extends Controller
{
    /** POST /api/admin/productos/{id}/imagenes — multipart: imagen + textoAlternativo */
    public function store(Request $request, Producto $producto): AdminProductoResource
    {
        $datos = $request->validate([
            // 2 MB: el límite por defecto de PHP (upload_max_filesize) en WampServer.
            'imagen' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'textoAlternativo' => ['required', 'string', 'max:255'],
        ], [
            'imagen.required' => 'Elige una imagen.',
            'imagen.image' => 'El archivo tiene que ser una imagen.',
            'imagen.mimes' => 'La imagen tiene que ser JPG, PNG o WebP.',
            'imagen.max' => 'La imagen no puede pesar más de 2 MB.',
            'textoAlternativo.required' => 'Describe la imagen para las personas que usan lector de pantalla.',
        ]);

        // Se guarda en storage/app/public/productos/{id}/ con un nombre único.
        $ruta = $request->file('imagen')->store("productos/{$producto->id}", 'public');

        $producto->imagenes()->create([
            'ruta' => $ruta,
            'texto_alternativo' => $datos['textoAlternativo'],
            // La nueva va al final; si es la primera, será la principal.
            'orden' => ($producto->imagenes()->max('orden') ?? -1) + 1,
        ]);

        return new AdminProductoResource($producto->load(Producto::RELACIONES));
    }

    /** PATCH /api/admin/productos/{id}/imagenes/{imagen}/principal */
    public function principal(Producto $producto, ImagenProducto $imagen): AdminProductoResource
    {
        $this->comprobarQueEsDelProducto($producto, $imagen);

        DB::transaction(function () use ($producto, $imagen) {
            // La elegida pasa a ser la 0 y las demás se colocan detrás, en su orden actual.
            $orden = 1;
            foreach ($producto->imagenes as $otra) {
                if ($otra->id !== $imagen->id) {
                    $otra->update(['orden' => $orden++]);
                }
            }
            $imagen->update(['orden' => 0]);
        });

        return new AdminProductoResource($producto->load(Producto::RELACIONES));
    }

    /** DELETE /api/admin/productos/{id}/imagenes/{imagen} */
    public function destroy(Producto $producto, ImagenProducto $imagen): AdminProductoResource
    {
        $this->comprobarQueEsDelProducto($producto, $imagen);

        $imagen->borrarArchivo();
        $imagen->delete();

        return new AdminProductoResource($producto->load(Producto::RELACIONES));
    }

    /** Evita borrar o mover la imagen de otro producto cambiando el id en la URL. */
    private function comprobarQueEsDelProducto(Producto $producto, ImagenProducto $imagen): void
    {
        abort_unless((int) $imagen->producto_id === (int) $producto->id, 404);
    }
}
