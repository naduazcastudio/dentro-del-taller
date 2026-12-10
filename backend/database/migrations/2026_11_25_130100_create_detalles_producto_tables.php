<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Una tabla de detalle por tipo de producto. Su clave primaria es también
 * la clave foránea al producto: cada producto tiene como máximo un detalle.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('talleres_en_linea', function (Blueprint $table) {
            $table->foreignId('producto_id')->primary()->constrained('productos')->cascadeOnDelete();
            $table->decimal('duracion_horas', 4, 1);
            $table->enum('nivel', ['iniciacion', 'intermedio', 'avanzado']);
        });

        Schema::create('talleres_presenciales', function (Blueprint $table) {
            $table->foreignId('producto_id')->primary()->constrained('productos')->cascadeOnDelete();
            $table->decimal('duracion_horas', 4, 1);
            $table->string('lugar');
            $table->boolean('material_incluido')->default(true);
            $table->unsignedTinyInteger('edad_minima')->nullable();
            $table->unsignedTinyInteger('edad_maxima')->nullable();
            $table->text('que_aprenderas')->nullable();
        });

        // Un taller presencial puede repetirse en varias fechas, cada una con sus plazas.
        Schema::create('sesiones', function (Blueprint $table) {
            $table->id();
            $table->foreignId('producto_id')
                ->constrained('talleres_presenciales', 'producto_id')
                ->cascadeOnDelete();
            $table->dateTime('fecha')->index();
            $table->unsignedSmallInteger('plazas_totales');
            $table->unsignedSmallInteger('plazas_libres');
            $table->timestamps();
        });

        Schema::create('laminas', function (Blueprint $table) {
            $table->foreignId('producto_id')->primary()->constrained('productos')->cascadeOnDelete();
            $table->string('tamano', 20);
            $table->unsignedInteger('existencias')->default(0);
        });

        Schema::create('servicios', function (Blueprint $table) {
            $table->foreignId('producto_id')->primary()->constrained('productos')->cascadeOnDelete();
            $table->enum('area', ['marca', 'web']);
            $table->text('incluye');
            $table->string('plazo');
            $table->string('formato');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('servicios');
        Schema::dropIfExists('laminas');
        Schema::dropIfExists('sesiones');
        Schema::dropIfExists('talleres_presenciales');
        Schema::dropIfExists('talleres_en_linea');
    }
};
