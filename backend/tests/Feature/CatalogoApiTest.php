<?php

namespace Tests\Feature;

use App\Models\Producto;
use Database\Seeders\CatalogoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CatalogoApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(CatalogoSeeder::class);
    }

    public function test_lista_los_productos_publicados(): void
    {
        $this->getJson('/api/productos')
            ->assertOk()
            ->assertJsonCount(6, 'data')
            ->assertJsonStructure(['data' => [['id', 'tipo', 'slug', 'titulo', 'precio', 'imagenes']]]);
    }

    public function test_filtra_por_tipo(): void
    {
        $this->getJson('/api/productos?tipo=servicio')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_rechaza_un_tipo_que_no_existe(): void
    {
        $this->getJson('/api/productos?tipo=camiseta')->assertUnprocessable();
    }

    public function test_devuelve_la_ficha_con_los_datos_de_su_tipo(): void
    {
        $this->getJson('/api/productos/animacion-2d')
            ->assertOk()
            ->assertJsonPath('data.tipo', 'taller-presencial')
            ->assertJsonPath('data.lugar', 'Aula de Naduazca Studio')
            ->assertJsonCount(2, 'data.sesiones');
    }

    public function test_un_producto_no_publicado_no_se_muestra(): void
    {
        Producto::where('slug', 'desarrollo-web')->update(['publicado' => false]);

        $this->getJson('/api/productos/desarrollo-web')->assertNotFound();
        $this->getJson('/api/productos')->assertJsonCount(5, 'data');
    }

    public function test_un_slug_inexistente_devuelve_404(): void
    {
        $this->getJson('/api/productos/no-existe')->assertNotFound();
    }
}
