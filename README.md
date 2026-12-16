# Corrida Fácil

**Controle de ganhos, combustível e carro para motoristas de aplicativo. Mostra quanto sobra de verdade no fim do dia.**

![Demonstração: painel da semana, simulação de um dia e comparação entre etanol e gasolina](imagens/demo.png)

> **O aplicativo oficial é privado.** Este repositório apresenta a ideia e traz uma demonstração separada, escrita do zero, com outro visual e dados fictícios. O código oficial, o endereço do app e o banco de dados não estão aqui.

## O problema
O app de corridas mostra quanto o motorista faturou, mas faturamento não é lucro. Combustível, pedágio, alimentação, manutenção e contas fixas saem do bolso depois, e quase ninguém soma tudo.

O Corrida Fácil junta essas contas num lugar só e responde a três perguntas:

- Quanto sobrou hoje, nesta semana e neste mês?
- Quanto vale a minha hora, e cada km rodado?
- Compensa abastecer com etanol ou gasolina?

## O que o app oficial faz

| Área | Para que serve |
|---|---|
| **Painel** | Lucro, horas e km por dia, mês ou ano, com metas e contas a vencer |
| **Lançar o dia** | Ganhos na Uber, na 99 e por fora, jornada com pausas, km, abastecimentos e gastos |
| **Consumo** | Km/L real do carro, autonomia do tanque e comparação entre etanol e gasolina |
| **Carro** | Manutenções feitas e aviso das próximas, por km ou por data |
| **Histórico e relatórios** | Dias lançados, relatório em PDF e planilha CSV |
| **Ajustes** | Dados do carro, metas, contas fixas e cópia de segurança |

Ele instala na tela de início do celular, exige login e funciona sem internet: o que for lançado offline é gravado quando a conexão volta.

## O que está neste repositório

| | App oficial | Esta demonstração |
|---|:---:|:---:|
| Lucro do dia, por hora e por km | ✅ | ✅ |
| Etanol ou gasolina | com o consumo medido | com o consumo digitado |
| Login e banco de dados | ✅ | — |
| Uso offline com sincronização | ✅ | — |
| Autonomia e previsão de manutenção | ✅ | — |
| Metas, contas fixas, PDF e CSV | ✅ | — |

## Rodar a demonstração
Baixe em **Code → Download ZIP**, descompacte e abra `demo/index.html` no navegador. Não precisa instalar nada, e o que você digita não é salvo nem enviado.

Para rodar os testes das contas, com o [Node.js](https://nodejs.org) instalado:

```bash
npm test
```

<img src="imagens/demo-celular.png" alt="Demonstração aberta na largura de um celular" width="300">

## Como foi pensado
O caminho dos dados, as contas e as decisões do projeto estão em [docs/como-funciona.md](docs/como-funciona.md).

**Feito com:** HTML, CSS e JavaScript, sem framework. O app oficial também usa Supabase (login e banco PostgreSQL) e service worker para o modo offline.

## Licença
Todos os direitos reservados. Você pode ver o código e rodar a demonstração para estudo. Copiar, republicar ou usar comercialmente exige autorização. Veja [LICENSE](LICENSE).

Uber e 99 são marcas dos seus donos. Este projeto não tem ligação com elas.

Criado por **Gustavo Pinheiro de Lima** · [@Gustavoopl](https://github.com/Gustavoopl)
