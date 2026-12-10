<?php

namespace Tests\Feature;

use App\Models\Producto;
use App\Models\User;
use Database\Seeders\CatalogoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminProductosApiTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(CatalogoSeeder::class);
        $this->admin = User::factory()->admin()->create();
    }

    private function lamina(array $cambios = []): array
    {
        return array_merge([
            'tipo' => 'lamina',
            'titulo' => 'Lámina Ibón',
            'resumen' => 'Un lago de montaña.',
            'descripcion' => 'Ilustración de un ibón del Pirineo.',
            'precio' => 20,
            'tamano' => 'A3',
            'existencias' => 10,
        ], $cambios);
    }

    public function test_un_cliente_no_puede_gestionar_productos(): void
    {
        $this->actingAs(User::factory()->create())
            ->postJson('/api/admin/productos', $this->lamina())
            ->assertForbidden();
    }

    public function test_lista_tambien_los_productos_no_publicados(): void
    {
        Producto::where('slug', 'desarrollo-web')->update(['publicado' => false]);

        $this->actingAs($this->admin)->getJson('/api/admin/productos')
            ->assertOk()
            ->assertJsonCount(6, 'data');
    }

    public function test_crea_una_lamina_con_su_detalle_y_un_slug(): void
    {
        $this->actingAs($this->admin)->postJson('/api/admin/productos', $this->lamina())
            ->assertCreated()
            ->assertJsonPath('data.slug', 'lamina-ibon')
            ->assertJsonPath('data.existencias', 10);

        $this->assertDatabaseHas('laminas', ['tamano' => 'A3', 'existencias' => 10]);
    }

    public function test_un_titulo_repetido_genera_un_slug_distinto(): void
    {
        $this->actingAs($this->admin)->postJson('/api/admin/productos', $this->lamina());
        $this->actingAs($this->admin)->postJson('/api/admin/productos', $this->lamina())
            ->assertJsonPath('data.slug', 'lamina-ibon-2');
    }

    public function test_valida_los_campos_propios_de_cada_tipo(): void
    {
        $this->actingAs($this->admin)
            ->postJson('/api/admin/productos', $this->lamina(['existencias' => -3, 'tamano' => '']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['existencias', 'tamano']);
    }

    public function test_crea_un_taller_presencial_con_sesiones(): void
    {
        $this->actingAs($this->admin)->postJson('/api/admin/productos', [
            'tipo' => 'taller-presencial',
            'titulo' => 'Cianotipia',
            'resumen' => 'Fotografía con el sol.',
            'descripcion' => 'Taller de cianotipia.',
            'precio' => 40,
            'duracionHoras' => 3,
            'lugar' => 'Aula',
            'materialIncluido' => true,
            'sesiones' => [
                ['fecha' => now()->addMonth()->toIso8601String(), 'plazasTotales' => 8],
            ],
        ])->assertCreated()->assertJsonPath('data.sesiones.0.plazasLibres', 8);
    }

    public function test_al_editar_las_plazas_se_respetan_las_ya_reservadas(): void
    {
        $producto = Producto::where('slug', 'animacion-2d')->first();
        $sesion = $producto->sesiones()->first();
        $sesion->update(['plazas_totales' => 20, 'plazas_libres' => 15]); // 5 reservadas

        $this->actingAs($this->admin)->putJson("/api/admin/productos/{$producto->id}", [
            'titulo' => $producto->titulo,
            'resumen' => $producto->resumen,
            'descripcion' => $producto->descripcion,
            'precio' => 35,
            'duracionHoras' => 3,
            'lugar' => 'Aula',
            'materialIncluido' => true,
            'sesiones' => [
                ['id' => $sesion->id, 'fecha' => $sesion->fecha->toIso8601String(), 'plazasTotales' => 25],
            ],
        ])->assertOk();

        $this->assertDatabaseHas('sesiones', ['id' => $sesion->id, 'plazas_totales' => 25, 'plazas_libres' => 20]);
        $this->assertSame(1, $producto->sesiones()->count()); // la otra sesión se ha eliminado
    }

    public function test_no_se_puede_cambiar_el_tipo_al_editar(): void
    {
        $producto = Producto::where('slug', 'lamina-abeto-del-pirineo')->first();

        $this->actingAs($this->admin)
            ->putJson("/api/admin/productos/{$producto->id}", $this->lamina(['tipo' => 'servicio']))
            ->assertJsonValidationErrors('tipo');
    }

    public function test_oculta_un_producto_del_catalogo_publico(): void
    {
        $producto = Producto::where('slug', 'diseno-de-marca')->first();

        $this->actingAs($this->admin)
            ->patchJson("/api/admin/productos/{$producto->id}/publicado", ['publicado' => false])
            ->assertJsonPath('data.publicado', false);

        $this->getJson('/api/productos/diseno-de-marca')->assertNotFound();
    }

    public function test_eliminar_un_producto_borra_tambien_su_detalle(): void
    {
        $producto = Producto::where('slug', 'lamina-abeto-del-pirineo')->first();

        $this->actingAs($this->admin)->deleteJson("/api/admin/productos/{$producto->id}")->assertNoContent();

        $this->assertDatabaseMissing('productos', ['id' => $producto->id]);
        $this->assertDatabaseMissing('laminas', ['producto_id' => $producto->id]);
    }
}
