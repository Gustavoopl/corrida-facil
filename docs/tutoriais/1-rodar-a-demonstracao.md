# 1. Rodar a demonstração

Você precisa só de um navegador. [Voltar aos tutoriais](../../README.md#tutoriais)

## Abrir no computador
1. Na página do repositório, clique em **Code → Download ZIP**.
2. Descompacte o arquivo.
3. Abra a pasta `demo` e dê dois cliques em `index.html`.

A faixa amarela no topo confirma que você está na demonstração.

## O que experimentar
- **Meta da semana:** mude para `1.000` e veja a barra encher.
- **Manutenção por km:** aumente o odômetro até um serviço vencer.
- **Simular um dia:** comece às `16:00` e termine à `01:00`. As horas são contadas certo mesmo virando a noite.
- **Etanol ou gasolina:** troque os preços pelos do posto perto de você.
- **Baixar planilha:** abre no Excel, no Numbers ou no Google Planilhas. O resultado é igual a [este exemplo](../../exemplos/semana-exemplo.csv).

## Rodar os testes
Instale o [Node.js](https://nodejs.org) (versão LTS), abra o terminal na pasta do projeto e rode:

```bash
npm test
```

O resultado deve mostrar `pass 7` e `fail 0`.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| A página abre sem cores | Descompacte o ZIP antes de abrir o `index.html` |
| Os valores ficam vazios | Mantenha todos os arquivos da pasta `demo` juntos |
| `npm: command not found` | Instale o Node.js e abra o terminal de novo |
