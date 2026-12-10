<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Roles y consentimiento comercial de las personas usuarias.
 * El rol de visitante no se guarda: es quien no ha iniciado sesión.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('rol', ['cliente', 'admin'])->default('cliente')->after('password');
            // RGPD: consentimiento separado de la compra, desactivado por defecto.
            $table->boolean('acepta_comunicaciones')->default(false)->after('rol');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['rol', 'acepta_comunicaciones']);
        });
    }
};
