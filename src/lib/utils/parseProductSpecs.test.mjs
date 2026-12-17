import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseProductSpecs } from './parseProductSpecs.ts';

test('parseProductSpecs: insignia de club con variaciones naturales de pack, medida y color', () => {
  const desc = `
    x 2 | Disponibilidad: bajo pedido
    Medidas: 8x2 cm
    Borde: verde petróleo
    Hilo: dorado
    Material: paño bordado
    Personalizado: incluye nombre y RH
  `;
  const { specs, narrative } = parseProductSpecs(desc);
  assert.equal(narrative, null);
  assert.equal(specs[0].value, '2 Unidades');
  assert.equal(specs[0].iconType, 'pack');
  assert.equal(specs[1].value, 'bajo pedido');
  assert.equal(specs[2].value, '8 × 2 cm');
  assert.equal(specs[2].iconType, 'ruler');
  assert.equal(specs[3].value, 'Borde Verde Petróleo');
  assert.equal(specs[3].swatchColor, '#0F4C45');
  assert.equal(specs[4].value, 'Hilo Dorado');
  assert.equal(specs[4].swatchColor, '#D4AF37');
  assert.equal(specs[5].value, '100% Textil');
  assert.equal(specs[6].value, 'Nombre + RH');
});

test('parseProductSpecs: uniforme completo con set de 2, tela azul rey y fallback inteligente', () => {
  const desc = `
    Presentación: set de 2
    Tela: paño azul rey de alta resistencia
    Botones: dorado
    Garantía: Costura reforzada para uso en campamentos y desfiles
  `;
  const { specs } = parseProductSpecs(desc);
  assert.equal(specs[0].value, '2 Unidades');
  assert.equal(specs[1].value, '100% Textil');
  assert.equal(specs[1].swatchColor, '#1D4ED8');
  assert.equal(specs[2].value, 'Hilo Dorado');
  assert.equal(specs[2].swatchColor, '#D4AF37');
  assert.equal(specs[3].iconType, 'check');
  assert.equal(specs[3].value, 'Costura reforzada para');
  assert.equal(specs[3].tooltip, 'Costura reforzada para uso en campamentos y desfiles');
});

test('parseProductSpecs: escudo bordado con diámetro, par y colores vinotinto/blanco/gris', () => {
  const desc = `
    par
    Tamaño: diámetro 7 cm
    Contorno: vinotinto
    Fondo: gris
    Acabado: tela bordada en alta densidad
  `;
  const { specs } = parseProductSpecs(desc);
  assert.equal(specs[0].value, '2 Unidades');
  assert.equal(specs[1].value, 'Ø 7 cm');
  assert.equal(specs[2].value, 'Borde Vinotinto');
  assert.equal(specs[2].swatchColor, '#7F1D1D');
  assert.equal(specs[3].value, 'Hilo Gris');
  assert.equal(specs[3].swatchColor, '#6B7280');
  assert.equal(specs[4].value, '100% Textil');
});
