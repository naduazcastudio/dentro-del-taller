<?php

namespace Database\Seeders;

use App\Models\Producto;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

/**
 * Datos de prueba del catálogo: un producto de cada tipo como mínimo.
 * Los precios, fechas y textos son provisionales; se sustituirán por los reales.
 */
class CatalogoSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            // Taller en línea
            $stopMotion = Producto::create([
                'tipo' => 'taller-en-linea',
                'slug' => 'stop-motion-en-familia',
                'titulo' => 'Stop motion en familia',
                'resumen' => 'Crea tu primera animación con objetos de casa.',
                'descripcion' => 'Aprende a dar vida a objetos cotidianos fotograma a fotograma. Vídeos a tu ritmo, que quedan en tu biblioteca para siempre.',
                'precio' => 25,
            ]);
            $stopMotion->tallerEnLinea()->create(['duracion_horas' => 2, 'nivel' => 'iniciacion', 'tematica' => 'stop-motion']);

            // Taller presencial con dos sesiones
            $animacion = Producto::create([
                'tipo' => 'taller-presencial',
                'slug' => 'animacion-2d',
                'titulo' => 'Animación 2D',
                'resumen' => 'Dibuja, fotograma a fotograma, en el aula.',
                'descripcion' => 'Una sesión práctica en el aula para descubrir la animación dibujada, del boceto al movimiento.',
                'precio' => 35,
            ]);
            $animacion->tallerPresencial()->create([
                'duracion_horas' => 3,
                'tematica' => 'animacion-2d',
                'lugar' => 'Aula de Naduazca Studio',
                'material_incluido' => true,
                'edad_minima' => 8,
                'edad_maxima' => 12,
                'que_aprenderas' => 'Los principios básicos del movimiento, cómo planificar una secuencia y cómo convertir tus dibujos en una animación corta que te llevas a casa.',
            ]);
            $animacion->sesiones()->createMany([
                ['fecha' => now()->addWeeks(2)->setTime(10, 0), 'plazas_totales' => 20, 'plazas_libres' => 20],
                ['fecha' => now()->addWeeks(6)->setTime(10, 0), 'plazas_totales' => 20, 'plazas_libres' => 3],
            ]);

            $carteles = Producto::create([
                'tipo' => 'taller-presencial',
                'slug' => 'diseno-de-carteles',
                'titulo' => 'Diseño de carteles',
                'resumen' => 'Los fundamentos del cartel, del boceto a la impresión.',
                'descripcion' => 'Un taller práctico para aprender composición, tipografía y color creando tu propio cartel.',
                'precio' => 30,
            ]);
            $carteles->tallerPresencial()->create([
                'duracion_horas' => 2,
                'tematica' => 'diseno',
                'lugar' => 'Aula de Naduazca Studio',
                'material_incluido' => true,
                'edad_minima' => 10,
                'edad_maxima' => 12,
            ]);
            $carteles->sesiones()->create([
                'fecha' => now()->addWeeks(4)->setTime(17, 0), 'plazas_totales' => 12, 'plazas_libres' => 12,
            ]);

            // Lámina
            $abeto = Producto::create([
                'tipo' => 'lamina',
                'slug' => 'lamina-abeto-del-pirineo',
                'titulo' => 'Lámina Abeto del Pirineo',
                'resumen' => 'Ilustración del paisaje pirenaico.',
                'descripcion' => 'Ilustración inspirada en el paisaje del Pirineo, impresa en papel de calidad.',
                'precio' => 18,
            ]);
            $abeto->lamina()->create(['tamano' => 'A4', 'existencias' => 40]);

            // Servicios
            $marca = Producto::create([
                'tipo' => 'servicio',
                'slug' => 'diseno-de-marca',
                'titulo' => 'Diseño de marca',
                'resumen' => 'Una identidad hecha a medida de tu proyecto.',
                'descripcion' => 'Te acompaño a dar forma a la identidad de tu proyecto: nombre, logotipo, colores y tipografías que cuenten quién eres.',
                'precio' => 300,
            ]);
            $marca->servicio()->create([
                'area' => 'marca',
                'incluye' => 'Sesión inicial para conocerte, propuesta de identidad, dos rondas de cambios y manual de uso de la marca.',
                'plazo' => '3 semanas',
                'formato' => 'A medida',
            ]);

            $web = Producto::create([
                'tipo' => 'servicio',
                'slug' => 'desarrollo-web',
                'titulo' => 'Desarrollo web',
                'resumen' => 'Una web propia, accesible y fácil de mantener.',
                'descripcion' => 'Diseño y desarrollo de la web de tu proyecto, adaptada a móvil y pensada para que la gestiones tú.',
                'precio' => 600,
            ]);
            $web->servicio()->create([
                'area' => 'web',
                'incluye' => 'Sesión inicial, diseño de las pantallas, desarrollo, publicación y una formación para gestionarla.',
                'plazo' => '6 semanas',
                'formato' => 'A medida',
            ]);
        });
    }
}
