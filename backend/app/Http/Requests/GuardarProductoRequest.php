<?php

namespace App\Http\Requests;

use App\Models\Producto;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Validación del formulario de producto del panel de administración.
 * Las reglas cambian según el tipo de producto. El tipo no se puede cambiar al editar.
 */
class GuardarProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        // El middleware «admin» ya ha comprobado el rol.
        return true;
    }

    public function tipo(): string
    {
        $producto = $this->route('producto');

        return $producto instanceof Producto ? $producto->tipo : (string) $this->input('tipo');
    }

    public function rules(): array
    {
        $creando = ! $this->route('producto');

        $reglas = [
            'tipo' => [$creando ? 'required' : 'prohibited', Rule::in(['taller-en-linea', 'taller-presencial', 'lamina', 'servicio'])],
            'titulo' => ['required', 'string', 'max:255'],
            'resumen' => ['required', 'string', 'max:255'],
            'descripcion' => ['required', 'string', 'max:5000'],
            'precio' => ['required', 'numeric', 'min:0', 'max:99999.99'],
            'publicado' => ['sometimes', 'boolean'],
        ];

        return $reglas + match ($this->tipo()) {
            'taller-en-linea' => [
                'tematica' => ['required', Rule::in(Producto::TEMATICAS)],
                'duracionHoras' => ['required', 'numeric', 'min:0.5', 'max:200'],
                'nivel' => ['required', Rule::in(['iniciacion', 'intermedio', 'avanzado'])],
            ],
            'taller-presencial' => [
                'tematica' => ['required', Rule::in(Producto::TEMATICAS)],
                'duracionHoras' => ['required', 'numeric', 'min:0.5', 'max:24'],
                'lugar' => ['required', 'string', 'max:255'],
                'materialIncluido' => ['required', 'boolean'],
                'edadMinima' => ['nullable', 'integer', 'min:0', 'max:99'],
                'edadMaxima' => ['nullable', 'integer', 'min:0', 'max:99', Rule::when($this->filled('edadMinima'), 'gte:edadMinima')],
                'queAprenderas' => ['nullable', 'string', 'max:2000'],
                'sesiones' => ['present', 'array', 'max:50'],
                'sesiones.*.id' => ['nullable', 'integer'],
                'sesiones.*.fecha' => ['required', 'date'],
                'sesiones.*.plazasTotales' => ['required', 'integer', 'min:1', 'max:500'],
            ],
            'lamina' => [
                'tamano' => ['required', 'string', 'max:20'],
                'existencias' => ['required', 'integer', 'min:0', 'max:100000'],
            ],
            'servicio' => [
                'area' => ['required', Rule::in(['marca', 'web'])],
                'incluye' => ['required', 'string', 'max:2000'],
                'plazo' => ['required', 'string', 'max:100'],
                'formato' => ['required', 'string', 'max:100'],
            ],
            default => [],
        };
    }

    public function messages(): array
    {
        return [
            'required' => 'Este campo es obligatorio.',
            'numeric' => 'Escribe un número.',
            'integer' => 'Escribe un número entero.',
            'min' => 'El valor es demasiado pequeño.',
            'max' => 'El valor es demasiado grande.',
            'date' => 'Escribe una fecha válida.',
            'edadMaxima.gte' => 'La edad máxima no puede ser menor que la mínima.',
            'tematica.required' => 'Elige la temática del taller.',
            'tipo.prohibited' => 'El tipo de un producto no se puede cambiar.',
            'in' => 'Elige una de las opciones.',
        ];
    }
}
