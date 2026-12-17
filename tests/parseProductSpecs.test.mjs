import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseProductSpecs } from '../src/lib/utils/parseProductSpecs.ts';

test('parseProductSpecs: insignia, uniforme y escudo generan íconos automáticamente', () => {
  const insignia = parseProductSpecs(`
    2 unidades
    Medidas: 8 cm x 2 cm
    Borde: verde petróleo
    Hilo: dorado
    Material: tela bordada
    Incluye: nombre y RH
  `);
  assert.equal(insignia.narrative, null);
  assert.equal(insignia.specs[0].value, '2 Unidades');
  assert.equal(insignia.specs[1].value, '8 × 2 cm');
  assert.equal(insignia.specs[2].swatchColor, '#0F4C45');
  assert.equal(insignia.specs[3].swatchColor, '#D4AF37');
  assert.equal(insignia.specs[4].value, '100% Textil');
  assert.equal(insignia.specs[5].value, 'Nombre + RH');

  const uniforme = parseProductSpecs(`
    set de 2
    Tela: paño azul rey
    Garantía: Confección artesanal en Medellín para campamentos
  `);
  assert.equal(uniforme.specs[0].value, '2 Unidades');
  assert.equal(uniforme.specs[1].swatchColor, '#1D4ED8');
  assert.equal(uniforme.specs[2].value, 'Confección artesanal en');
  assert.equal(uniforme.specs[2].tooltip, 'Confección artesanal en Medellín para campamentos');

  const escudo = parseProductSpecs(`
    par
    Tamaño: diámetro 7 cm
    Contorno: vinotinto
  `);
  assert.equal(escudo.specs[0].value, '2 Unidades');
  assert.equal(escudo.specs[1].value, 'Ø 7 cm');
  assert.equal(escudo.specs[2].swatchColor, '#7F1D1D');
});

test('parseProductSpecs: prenda sin etiquetas explícitas conserva narrativa', () => {
  const text = 'Vestido elegante confeccionado en lino natural en nuestro taller de Medellín.';
  const res = parseProductSpecs(text);
  assert.deepEqual(res.specs, []);
  assert.equal(res.narrative, text);
});
