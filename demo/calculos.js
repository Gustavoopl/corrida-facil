// Contas básicas da demonstração. Funções puras: recebem números e devolvem números.
(function (raiz) {
  'use strict';

  const numero = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

  function minutos(hora) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(hora || '');
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }

  // Minutos trabalhados, já sem a pausa. Aceita jornada que passa da meia-noite.
  function jornada(inicio, fim, pausa) {
    const a = minutos(inicio);
    const b = minutos(fim);
    if (a === null || b === null) return 0;
    const total = b >= a ? b - a : b + 24 * 60 - a;
    return Math.max(0, total - numero(pausa));
  }

  function resumoDoDia(dia) {
    const ganhos = numero(dia.ganhos);
    const custos = numero(dia.combustivel) + numero(dia.outrosGastos);
    const lucro = ganhos - custos;
    const min = jornada(dia.inicio, dia.fim, dia.pausa);
    const km = numero(dia.km);
    return {
      ganhos, custos, lucro, km, min,
      lucroPorHora: min > 0 ? lucro / (min / 60) : null,
      lucroPorKm: km > 0 ? lucro / km : null,
    };
  }

  function resumoDoPeriodo(dias) {
    const t = { ganhos: 0, custos: 0, lucro: 0, km: 0, min: 0 };
    for (const dia of dias) {
      const r = resumoDoDia(dia);
      for (const campo of Object.keys(t)) t[campo] += r[campo];
    }
    t.lucroPorHora = t.min > 0 ? t.lucro / (t.min / 60) : null;
    t.lucroPorKm = t.km > 0 ? t.lucro / t.km : null;
    return t;
  }

  // Compara o custo por km dos dois combustíveis.
  function compararCombustivel({ precoEtanol, precoGasolina, kmlEtanol, kmlGasolina }) {
    const valores = [precoEtanol, precoGasolina, kmlEtanol, kmlGasolina].map(numero);
    if (valores.some((v) => v <= 0)) return null;
    const etanol = valores[0] / valores[2];
    const gasolina = valores[1] / valores[3];
    return { etanol, gasolina, melhor: etanol < gasolina ? 'Etanol' : 'Gasolina' };
  }

  // Quanto da meta já foi alcançado e quanto ainda falta.
  function progressoDaMeta(valor, meta) {
    if (numero(meta) <= 0) return null;
    return { porcento: Math.round((numero(valor) / numero(meta)) * 100), falta: Math.max(0, numero(meta) - numero(valor)) };
  }

  // Situação de um serviço só pelo km: em dia, em breve (últimos 10%) ou vencido.
  function situacaoDoServico({ kmAtual, kmUltimaVez, intervalo }) {
    if (numero(intervalo) <= 0) return null;
    const faltam = numero(kmUltimaVez) + numero(intervalo) - numero(kmAtual);
    const situacao = faltam < 0 ? 'Vencido' : faltam <= numero(intervalo) * 0.1 ? 'Em breve' : 'Em dia';
    return { faltam, situacao };
  }

  // Planilha com ponto e vírgula e vírgula decimal, como o Excel em português espera.
  function planilha(dias) {
    const n = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
    const linhas = dias.map((d) => {
      const r = resumoDoDia(d);
      return [d.dia, n(r.ganhos), n(r.custos), n(r.lucro), n(r.km), n(r.min / 60)].join(';');
    });
    return ['Dia;Ganhos;Custos;Lucro;Km;Horas', ...linhas].join('\r\n');
  }

  const api = { jornada, resumoDoDia, resumoDoPeriodo, compararCombustivel, progressoDaMeta, situacaoDoServico, planilha };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.Calculos = api;
})(typeof window !== 'undefined' ? window : globalThis);
