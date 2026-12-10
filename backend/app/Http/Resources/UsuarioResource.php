<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** Datos de la persona usuaria que se envían a Angular (nunca la contraseña). */
class UsuarioResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nombre' => $this->name,
            'email' => $this->email,
            'rol' => $this->rol,
            'aceptaComunicaciones' => $this->acepta_comunicaciones,
        ];
    }
}
