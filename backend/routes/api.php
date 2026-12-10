<?php

use App\Http\Controllers\Api\Admin\ImagenProductoController;
use App\Http\Controllers\Api\Admin\ProductoAdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductoController;
use Illuminate\Support\Facades\Route;

// Catálogo público
Route::get('/productos', [ProductoController::class, 'index']);
Route::get('/productos/{producto}', [ProductoController::class, 'show']);

// Acceso. Máximo 5 intentos por minuto para impedir adivinar contraseñas.
Route::middleware('throttle:5,1')->group(function () {
    Route::post('/registro', [AuthController::class, 'registro']);
    Route::post('/login', [AuthController::class, 'login']);
});

// Con sesión iniciada
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/yo', [AuthController::class, 'yo']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Solo administradora. En el panel los productos se identifican por id ({producto:id}),
    // porque el slug puede cambiar.
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/comprobar', fn () => response()->json(['ok' => true]));

        Route::get('/productos', [ProductoAdminController::class, 'index']);
        Route::post('/productos', [ProductoAdminController::class, 'store']);
        Route::get('/productos/{producto:id}', [ProductoAdminController::class, 'show']);
        Route::put('/productos/{producto:id}', [ProductoAdminController::class, 'update']);
        Route::patch('/productos/{producto:id}/publicado', [ProductoAdminController::class, 'publicado']);
        Route::delete('/productos/{producto:id}', [ProductoAdminController::class, 'destroy']);

        // Imágenes de un producto. La primera es la principal (la de la tarjeta del catálogo).
        Route::post('/productos/{producto:id}/imagenes', [ImagenProductoController::class, 'store']);
        Route::patch('/productos/{producto:id}/imagenes/{imagen}/principal', [ImagenProductoController::class, 'principal']);
        Route::delete('/productos/{producto:id}/imagenes/{imagen}', [ImagenProductoController::class, 'destroy']);
    });
});
