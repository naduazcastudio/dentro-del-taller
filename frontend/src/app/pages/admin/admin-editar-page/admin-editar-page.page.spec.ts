import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AdminEditarPagePage } from './admin-editar-page.page';

describe('AdminEditarPagePage', () => {
  let fixture: ComponentFixture<AdminEditarPagePage>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEditarPagePage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminEditarPagePage);
    http = TestBed.inject(HttpTestingController);
    fixture.componentRef.setInput('tipo', 'lamina');
    fixture.componentRef.setInput('id', '7');
    fixture.detectChanges();
  });

  it('carga el producto y rellena el formulario con sus datos', async () => {
    http.expectOne(`${environment.apiUrl}/admin/productos/7`).flush({
      data: {
        id: 7, tipo: 'lamina', slug: 'abeto', titulo: 'Lámina Abeto del Pirineo', resumen: 'Abeto',
        descripcion: 'Lámina ilustrada', imagenes: [], precio: 18, publicado: true, tamano: 'A4', existencias: 40,
      },
    });
    await fixture.whenStable();
    fixture.detectChanges();

    const elemento: HTMLElement = fixture.nativeElement;
    expect(elemento.querySelector<HTMLInputElement>('#titulo')?.value).toBe('Lámina Abeto del Pirineo');
    expect(elemento.querySelector<HTMLInputElement>('#existencias')?.value).toBe('40');
    // Los campos de otros tipos no aparecen.
    expect(elemento.querySelector('#lugar')).toBeNull();
  });
});
