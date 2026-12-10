<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\GuardarProductoRequest;
use App\Http\Resources\AdminProductoResource;
use App\Models\Producto;
use App\Services\GuardarProducto;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/** Gestión del catálogo desde el panel de administración (CRUD). */
class ProductoAdminController extends Controller
{
    /** GET /api/admin/productos?tipo=lamina — incluye los no publicados. */
    public function index(Request $request): AnonymousResourceCollection
    {
        $validados = $request->validate([
            'tipo' => ['sometimes', 'in:taller-en-linea,taller-presencial,lamina,servicio'],
        ]);

        $productos = Producto::with(Producto::RELACIONES)
            ->when($validados['tipo'] ?? null, fn ($query, $tipo) => $query->where('tipo', $tipo))
            ->orderBy('titulo')
            ->get();

        return AdminProductoResource::collection($productos);
    }

    /** GET /api/admin/productos/{id} */
    public function show(Producto $producto): AdminProductoResource
    {
        return new AdminProductoResource($producto->load(Producto::RELACIONES));
    }

    /** POST /api/admin/productos */
    public function store(GuardarProductoRequest $request, GuardarProducto $guardar): JsonResponse
    {
        $producto = $guardar($request->validated());

        return (new AdminProductoResource($producto))->response()->setStatusCode(201);
    }

    /** PUT /api/admin/productos/{id} */
    public function update(GuardarProductoRequest $request, Producto $producto, GuardarProducto $guardar): AdminProductoResource
    {
        return new AdminProductoResource($guardar($request->validated(), $producto));
    }

    /** PATCH /api/admin/productos/{id}/publicado — mostrar u ocultar en el catálogo. */
    public function publicado(Request $request, Producto $producto): AdminProductoResource
    {
        $datos = $request->validate(['publicado' => ['required', 'boolean']]);
        $producto->update($datos);

        return new AdminProductoResource($producto->load(Producto::RELACIONES));
    }

    /** DELETE /api/admin/productos/{id} — borra también su detalle, imágenes y sesiones (cascada). */
    public function destroy(Producto $producto): JsonResponse
    {
        $producto->delete();

        return response()->json(null, 204);
    }
}
