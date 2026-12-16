(function () {
  'use strict';
  const { resumoDoDia, resumoDoPeriodo, compararCombustivel, progressoDaMeta, situacaoDoServico, planilha } = window.Calculos;
  const el = (id) => document.getElementById(id);

  const reais = (v) => (v === null ? '—' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
  const horas = (min) => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`;
  // Aceita 1300, 1.300 e 1.300,50.
  const ler = (id) => Number(el(id).value.trim().replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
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

  function simularMeta() {
    const { lucro } = resumoDoPeriodo(window.DIAS_FICTICIOS);
    const r = progressoDaMeta(lucro, ler('m-meta'));
    el('m-barra').value = r ? Math.min(100, r.porcento) : 0;
    escrever('m-porcento', r ? `${r.porcento}%` : '—');
    escrever('m-falta', r ? reais(r.falta) : '—');
  }

  function simularServicos() {
    const linhas = window.SERVICOS_FICTICIOS.map((servico) => {
      const r = situacaoDoServico({ ...servico, kmAtual: ler('s-km') });
      const item = document.createElement('div');
      const nome = document.createElement('dt');
      const situacao = document.createElement('dd');
      nome.textContent = servico.nome;
      situacao.textContent = r.faltam >= 0
        ? `${r.situacao}: faltam ${r.faltam.toLocaleString('pt-BR')} km`
        : `${r.situacao}: passou ${(-r.faltam).toLocaleString('pt-BR')} km`;
      situacao.className = r.situacao === 'Em dia' ? '' : 'atencao';
      item.append(nome, situacao);
      return item;
    });
    el('s-lista').replaceChildren(...linhas);
  }

  function historico() {
    for (const d of window.DIAS_FICTICIOS) {
      const r = resumoDoDia(d);
      const linha = el('h-linhas').insertRow();
      for (const texto of [d.dia, reais(r.ganhos), reais(r.custos), reais(r.lucro), `${r.km} km`, horas(r.min)]) {
        linha.insertCell().textContent = texto;
      }
    }
  }

  function baixarPlanilha() {
    // O \ufeff no início faz o Excel reconhecer os acentos.
    const arquivo = new Blob(['\ufeff' + planilha(window.DIAS_FICTICIOS)], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(arquivo);
    link.download = 'semana-exemplo.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  el('m-meta').addEventListener('input', simularMeta);
  el('s-km').addEventListener('input', simularServicos);
  el('h-baixar').addEventListener('click', baixarPlanilha);
  el('form-dia').addEventListener('input', simularDia);
  el('form-posto').addEventListener('input', simularPosto);
  for (const f of document.forms) f.addEventListener('submit', (e) => e.preventDefault());
  painel();
  simularDia();
  simularPosto();
  simularMeta();
  simularServicos();
  historico();
})();
