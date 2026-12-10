<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Solo deja pasar a la administradora. La comprobación se hace en el servidor:
 * el guard de Angular solo mejora la experiencia, no protege los datos.
 */
class EsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_unless($request->user()?->esAdmin(), 403, 'Esta acción es solo para la administradora.');

        return $next($request);
    }
}
