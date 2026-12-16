# Como o Corrida Fácil funciona

Visão geral do app oficial, sem detalhes internos de implementação.

## Caminho dos dados

```mermaid
flowchart LR
  A["Motorista<br/>lança o dia"] --> B["App no celular"]
  B -- "com internet" --> C["Banco de dados<br/>ligado à conta"]
  B -- "sem internet" --> D["Fila no aparelho"]
  D -- "quando a conexão volta" --> C
  C --> E["Painel, consumo<br/>e relatórios"]
```

## As contas principais

| Resultado | Conta |
|---|---|
| Lucro do dia | ganhos − combustível − outros gastos |
| Tempo trabalhado | término − início − pausas |
| Lucro por hora | lucro ÷ tempo trabalhado |
| Lucro por km | lucro ÷ km rodados |
| Custo do combustível por km | preço do litro ÷ km por litro |

### Por que não usar só a regra dos 70%
A regra popular diz que o etanol compensa quando custa até 70% do preço da gasolina. Esse número é uma média, e cada carro tem o seu. O app mede o consumo real e compara o **custo por km** de cada combustível.

Com os valores da demonstração:

- Etanol: R$ 4,20 ÷ 9 km/L = **R$ 0,47 por km**
- Gasolina: R$ 6,30 ÷ 12,5 km/L = **R$ 0,50 por km**

Nesse carro o etanol compensa, ainda que por pouco.

## Decisões do projeto

- **Lucro primeiro.** O número em destaque é o que sobra, não o faturamento.
- **Um lançamento por dia.** O motorista preenche tudo de uma vez, no fim da jornada.
- **Jornada que vira a noite.** Quem começa às 16h e termina à 1h tem as horas contadas certo.
- **Internet instável é normal.** Um lançamento feito sem sinal não pode se perder.
- **Dados do motorista são privados.** O acesso exige login, e esta demonstração não usa nenhum dado real.

## Código da demonstração

| Arquivo | Papel |
|---|---|
| `demo/calculos.js` | Contas, em funções puras |
| `demo/dados-ficticios.js` | Semana inventada |
| `demo/app.js` | Liga as contas à tela |
| `testes/calculos.test.js` | Testes das contas |
