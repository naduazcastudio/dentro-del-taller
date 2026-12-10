<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // Cuentas de prueba. La contraseña de ambas es «password» (solo en local).
        User::factory()->admin()->create([
            'name' => 'Administradora',
            'email' => 'admin@dentrodeltaller.test',
        ]);

        User::factory()->create([
            'name' => 'Cliente de prueba',
            'email' => 'cliente@dentrodeltaller.test',
        ]);

        $this->call(CatalogoSeeder::class);
    }
}
