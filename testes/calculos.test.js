const test = require('node:test');
const assert = require('node:assert/strict');
const { jornada, resumoDoDia, resumoDoPeriodo, compararCombustivel } = require('../demo/calculos.js');

test('jornada desconta a pausa e atravessa a meia-noite', () => {
  assert.equal(jornada('08:00', '17:00', 60), 480);
  assert.equal(jornada('16:00', '01:00', 60), 480);
  assert.equal(jornada('', '17:00', 0), 0);
});

test('lucro do dia é ganho menos custos', () => {
  const r = resumoDoDia({ ganhos: 280, combustivel: 75, outrosGastos: 25, km: 180, inicio: '16:00', fim: '01:00', pausa: 60 });
  assert.equal(r.lucro, 180);
  assert.equal(r.lucroPorHora, 22.5);
  assert.equal(r.lucroPorKm, 1);
});

test('sem horas nem km não divide por zero', () => {
  const r = resumoDoPeriodo([{ ganhos: 100 }]);
  assert.equal(r.lucro, 100);
  assert.equal(r.lucroPorHora, null);
  assert.equal(r.lucroPorKm, null);
});

test('combustível é escolhido pelo custo por km', () => {
  assert.equal(compararCombustivel({ precoEtanol: 4, precoGasolina: 6, kmlEtanol: 10, kmlGasolina: 12 }).melhor, 'Etanol');
  assert.equal(compararCombustivel({ precoEtanol: 5, precoGasolina: 6, kmlEtanol: 8, kmlGasolina: 12 }).melhor, 'Gasolina');
  assert.equal(compararCombustivel({ precoEtanol: 0, precoGasolina: 6, kmlEtanol: 8, kmlGasolina: 12 }), null);
});
