import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Producto } from '../models/producto';
import { CatalogoService } from './catalogo.service';

describe('CatalogoService', () => {
  let servicio: CatalogoService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/productos`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    servicio = TestBed.inject(CatalogoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('pide la lista de productos y devuelve el contenido de «data»', () => {
    let recibidos: Producto[] = [];
    servicio.listar().subscribe((productos) => (recibidos = productos));

    const peticion = http.expectOne(url);
    expect(peticion.request.method).toBe('GET');
    peticion.flush({ data: [{ id: 1, slug: 'prueba' }] });

    expect(recibidos.length).toBe(1);
  });

  it('envía el tipo como parámetro de búsqueda', () => {
    servicio.listar('lamina').subscribe();
    http.expectOne(`${url}?tipo=lamina`).flush({ data: [] });
  });

  it('pide la ficha por su slug', () => {
    servicio.obtener('animacion-2d').subscribe();
    http.expectOne(`${url}/animacion-2d`).flush({ data: {} });
  });
});
