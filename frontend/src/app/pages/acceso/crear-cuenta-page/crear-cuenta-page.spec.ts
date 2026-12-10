import { FormControl, FormGroup } from '@angular/forms';
import { contrasenasCoinciden } from './crear-cuenta-page';

describe('contrasenasCoinciden', () => {
  const grupo = (password: string, confirmacion: string) =>
    new FormGroup({ password: new FormControl(password), password_confirmation: new FormControl(confirmacion) });

  it('no da error si coinciden', () => {
    expect(contrasenasCoinciden(grupo('clave1234', 'clave1234'))).toBeNull();
  });

  it('da error si no coinciden', () => {
    expect(contrasenasCoinciden(grupo('clave1234', 'otra1234'))).toEqual({ noCoinciden: true });
  });
});
