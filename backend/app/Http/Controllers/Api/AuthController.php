<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UsuarioResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

/**
 * Registro, inicio y cierre de sesión con tokens de Laravel Sanctum.
 * Angular guarda el token y lo envía en cada petición (cabecera Authorization).
 */
class AuthController extends Controller
{
    /** Mensajes de validación en castellano, tal como los verá la persona usuaria. */
    private const MENSAJES = [
        'nombre.required' => 'Escribe tu nombre.',
        'email.required' => 'Escribe tu correo electrónico.',
        'email.email' => 'Escribe un correo electrónico válido.',
        'email.unique' => 'Ya existe una cuenta con este correo. Prueba a iniciar sesión.',
        'password.required' => 'Escribe una contraseña.',
        'password.confirmed' => 'Las contraseñas no coinciden.',
        'password.min' => 'La contraseña debe tener al menos 8 caracteres.',
        'password.letters' => 'La contraseña debe incluir al menos una letra.',
        'password.numbers' => 'La contraseña debe incluir al menos un número.',
    ];

    /** POST /api/registro */
    public function registro(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
            'aceptaComunicaciones' => ['sometimes', 'boolean'],
        ], self::MENSAJES);

        // El rol no se acepta desde fuera: toda cuenta nueva es de cliente.
        $usuario = User::create([
            'name' => $datos['nombre'],
            'email' => $datos['email'],
            'password' => $datos['password'], // se cifra sola (cast «hashed»)
            'acepta_comunicaciones' => $datos['aceptaComunicaciones'] ?? false,
        ]);

        return $this->respuestaConToken($usuario, 201);
    }

    /** POST /api/login */
    public function login(Request $request): JsonResponse
    {
        $datos = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ], self::MENSAJES);

        $usuario = User::where('email', $datos['email'])->first();

        // Mismo mensaje si falla el correo o la contraseña: no se revela qué cuentas existen.
        if (! $usuario || ! Hash::check($datos['password'], $usuario->password)) {
            throw ValidationException::withMessages([
                'email' => 'El correo o la contraseña no son correctos.',
            ]);
        }

        return $this->respuestaConToken($usuario);
    }

    /** POST /api/logout: invalida solo el token con el que se ha hecho la petición. */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(null, 204);
    }

    /** GET /api/yo: la persona usuaria de la sesión actual. */
    public function yo(Request $request): UsuarioResource
    {
        return new UsuarioResource($request->user());
    }

    private function respuestaConToken(User $usuario, int $estado = 200): JsonResponse
    {
        $token = $usuario->createToken('angular')->plainTextToken;

        return response()->json([
            'token' => $token,
            'usuario' => new UsuarioResource($usuario),
        ], $estado);
    }
}
