import { Component, input } from '@angular/core';
import { TallerPresencial } from '../../../core/models/producto';

/** Lugar y material de un taller presencial (frame 29). */
@Component({
  imports: [],
  selector: 'app-informacion-practica',
  styleUrl: './informacion-practica.scss',
  templateUrl: './informacion-practica.html',
})
export class InformacionPractica {
  readonly taller = input.required<TallerPresencial>();
}
