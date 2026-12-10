<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductoResource;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/** Catálogo público: no requiere iniciar sesión. */
class ProductoController extends Controller
{
    /**
     * GET /api/productos
     * Lista los productos publicados. Admite ?tipo=lamina para filtrar por tipo.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $validados = $request->validate([
            'tipo' => ['sometimes', 'in:taller-en-linea,taller-presencial,lamina,servicio'],
        ]);

        $productos = Producto::publicados()
            ->with(Producto::RELACIONES)
            ->when($validados['tipo'] ?? null, fn ($query, $tipo) => $query->where('tipo', $tipo))
            ->orderBy('titulo')
            ->get();

        return ProductoResource::collection($productos);
    }

    /**
     * GET /api/productos/{slug}
     * Ficha de un producto. Si no existe o no está publicado, responde 404.
     */
    public function show(Producto $producto): ProductoResource
    {
        abort_unless($producto->publicado, 404);

        return new ProductoResource($producto->load(Producto::RELACIONES));
    }
}
