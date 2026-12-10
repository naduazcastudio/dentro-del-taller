<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Temática de los talleres (animación 2D, stop motion, diseño…), para filtrar el catálogo.
 * Va en las dos tablas de talleres. Es un texto y no un enum para poder añadir temáticas
 * sin otra migración: la lista válida está en Producto::TEMATICAS.
 * Admite null para no romper los talleres que ya existen; el formulario la exige al guardar.
 */
return new class extends Migration
{
    public function up(): void
    {
        foreach (['talleres_en_linea', 'talleres_presenciales'] as $tabla) {
            Schema::table($tabla, function (Blueprint $table) {
                $table->string('tematica', 30)->nullable()->index();
            });
        }

        // Temática de los talleres de ejemplo del CatalogoSeeder, si existen.
        $ejemplos = [
            'stop-motion-en-familia' => 'stop-motion',
            'animacion-2d' => 'animacion-2d',
            'diseno-de-carteles' => 'diseno',
        ];
        foreach ($ejemplos as $slug => $tematica) {
            $id = DB::table('productos')->where('slug', $slug)->value('id');
            if ($id) {
                DB::table('talleres_en_linea')->where('producto_id', $id)->update(['tematica' => $tematica]);
                DB::table('talleres_presenciales')->where('producto_id', $id)->update(['tematica' => $tematica]);
            }
        }
    }

    public function down(): void
    {
        foreach (['talleres_en_linea', 'talleres_presenciales'] as $tabla) {
            Schema::table($tabla, function (Blueprint $table) {
                $table->dropIndex(['tematica']);
                $table->dropColumn('tematica');
            });
        }
    }
};
