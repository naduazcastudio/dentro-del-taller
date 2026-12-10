<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    private function datosRegistro(array $cambios = []): array
    {
        return array_merge([
            'nombre' => 'Marta',
            'email' => 'marta@example.com',
            'password' => 'clave1234',
            'password_confirmation' => 'clave1234',
        ], $cambios);
    }

    public function test_el_registro_crea_una_cuenta_de_cliente_y_devuelve_un_token(): void
    {
        $this->postJson('/api/registro', $this->datosRegistro())
            ->assertCreated()
            ->assertJsonStructure(['token', 'usuario' => ['id', 'nombre', 'email', 'rol']])
            ->assertJsonPath('usuario.rol', 'cliente')
            ->assertJsonMissingPath('usuario.password');
    }

    public function test_no_se_puede_registrar_como_administradora(): void
    {
        $this->postJson('/api/registro', $this->datosRegistro(['rol' => 'admin']))
            ->assertJsonPath('usuario.rol', 'cliente');
    }

    public function test_el_consentimiento_comercial_esta_desactivado_por_defecto(): void
    {
        $this->postJson('/api/registro', $this->datosRegistro())
            ->assertJsonPath('usuario.aceptaComunicaciones', false);
    }

    public function test_las_contrasenas_deben_coincidir(): void
    {
        $this->postJson('/api/registro', $this->datosRegistro(['password_confirmation' => 'otra1234']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors('password');
    }

    public function test_no_se_puede_repetir_un_correo(): void
    {
        User::factory()->create(['email' => 'marta@example.com']);

        $this->postJson('/api/registro', $this->datosRegistro())
            ->assertJsonValidationErrors('email');
    }

    public function test_inicia_sesion_con_las_credenciales_correctas(): void
    {
        User::factory()->create(['email' => 'marta@example.com']);

        $this->postJson('/api/login', ['email' => 'marta@example.com', 'password' => 'password'])
            ->assertOk()
            ->assertJsonStructure(['token', 'usuario']);
    }

    public function test_rechaza_una_contrasena_incorrecta_sin_revelar_si_el_correo_existe(): void
    {
        User::factory()->create(['email' => 'marta@example.com']);

        $existente = $this->postJson('/api/login', ['email' => 'marta@example.com', 'password' => 'mala']);
        $inexistente = $this->postJson('/api/login', ['email' => 'nadie@example.com', 'password' => 'mala']);

        $existente->assertUnprocessable();
        $this->assertSame($existente->json('errors.email'), $inexistente->json('errors.email'));
    }

    public function test_limita_los_intentos_de_inicio_de_sesion(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/login', ['email' => 'nadie@example.com', 'password' => 'mala']);
        }

        $this->postJson('/api/login', ['email' => 'nadie@example.com', 'password' => 'mala'])
            ->assertStatus(429);
    }

    public function test_sin_token_no_se_puede_consultar_la_cuenta(): void
    {
        $this->getJson('/api/yo')->assertUnauthorized();
    }

    public function test_con_token_devuelve_la_cuenta_y_el_logout_lo_invalida(): void
    {
        User::factory()->create(['email' => 'marta@example.com']);
        $token = $this->postJson('/api/login', ['email' => 'marta@example.com', 'password' => 'password'])->json('token');

        $this->withToken($token)->getJson('/api/yo')->assertOk()->assertJsonPath('data.email', 'marta@example.com');
        $this->withToken($token)->postJson('/api/logout')->assertNoContent();

        $this->app['auth']->forgetGuards();
        $this->withToken($token)->getJson('/api/yo')->assertUnauthorized();
    }

    public function test_solo_la_administradora_accede_a_las_rutas_de_admin(): void
    {
        $cliente = User::factory()->create();
        $admin = User::factory()->admin()->create();

        $this->actingAs($cliente)->getJson('/api/admin/comprobar')->assertForbidden();
        $this->actingAs($admin)->getJson('/api/admin/comprobar')->assertOk();
    }
}
