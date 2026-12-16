(function () {
  'use strict';
  const { resumoDoDia, resumoDoPeriodo, compararCombustivel } = window.Calculos;
  const el = (id) => document.getElementById(id);

  const reais = (v) => (v === null ? '—' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
  const horas = (min) => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`;
  const ler = (id) => Number(el(id).value.trim().replace(',', '.'));
  const escrever = (id, texto) => { el(id).textContent = texto; };

  function painel() {
    const dias = window.DIAS_FICTICIOS;
    const total = resumoDoPeriodo(dias);
    escrever('p-lucro', reais(total.lucro));
    escrever('p-ganhos', reais(total.ganhos));
    escrever('p-custos', reais(total.custos));
    escrever('p-hora', reais(total.lucroPorHora));
    escrever('p-km', reais(total.lucroPorKm));
    escrever('p-horas', horas(total.min));

    const maior = Math.max(...dias.map((d) => d.ganhos));
    for (const d of dias) {
      const r = resumoDoDia(d);
      const coluna = document.createElement('li');
      const valor = document.createElement('b');
      const barra = document.createElement('i');
      const nome = document.createElement('span');
      valor.textContent = Math.round(r.lucro);
      barra.style.height = `${(r.lucro / maior) * 100}%`;
      nome.textContent = d.dia;
      coluna.append(valor, barra, nome);
      el('p-grafico').append(coluna);
    }
  }

  function simularDia() {
    const r = resumoDoDia({
      ganhos: ler('d-ganhos'), combustivel: ler('d-comb'), outrosGastos: ler('d-gastos'), km: ler('d-km'),
      inicio: el('d-inicio').value, fim: el('d-fim').value, pausa: ler('d-pausa'),
    });
    escrever('d-lucro', reais(r.lucro));
    escrever('d-horas', horas(r.min));
    escrever('d-hora', reais(r.lucroPorHora));
    escrever('d-porkm', reais(r.lucroPorKm));
  }

  function simularPosto() {
    const r = compararCombustivel({
      precoEtanol: ler('posto-etanol'), precoGasolina: ler('posto-gasolina'), kmlEtanol: ler('kml-etanol'), kmlGasolina: ler('kml-gasolina'),
    });
    escrever('c-melhor', r ? r.melhor : 'Preencha os quatro campos');
    escrever('c-etanol', r ? `${reais(r.etanol)} por km` : '—');
    escrever('c-gasolina', r ? `${reais(r.gasolina)} por km` : '—');
  }

  el('form-dia').addEventListener('input', simularDia);
  el('form-posto').addEventListener('input', simularPosto);
  for (const f of document.forms) f.addEventListener('submit', (e) => e.preventDefault());
  painel();
  simularDia();
  simularPosto();
})();
