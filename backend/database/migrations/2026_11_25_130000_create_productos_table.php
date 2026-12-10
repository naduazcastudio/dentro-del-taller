<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Tabla base del catálogo: los datos que comparten todos los productos.
 * Los datos propios de cada tipo están en su tabla de detalle (relación 1:1).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('productos', function (Blueprint $table) {
            $table->id();
            $table->enum('tipo', ['taller-en-linea', 'taller-presencial', 'lamina', 'servicio'])->index();
            $table->string('slug')->unique();
            $table->string('titulo');
            $table->string('resumen');
            $table->text('descripcion');
            // En los servicios es el precio «desde».
            $table->decimal('precio', 8, 2);
            // Permite preparar un producto sin mostrarlo todavía en el catálogo.
            $table->boolean('publicado')->default(true);
            $table->timestamps();
        });

        Schema::create('imagenes_producto', function (Blueprint $table) {
            $table->id();
            $table->foreignId('producto_id')->constrained('productos')->cascadeOnDelete();
            $table->string('ruta');
            // Texto alternativo obligatorio para los lectores de pantalla.
            $table->string('texto_alternativo');
            $table->unsignedSmallInteger('orden')->default(0);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('imagenes_producto');
        Schema::dropIfExists('productos');
    }
};
