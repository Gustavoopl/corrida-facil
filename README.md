# Corrida Fácil

**Controle de ganhos, combustível e carro para motoristas de aplicativo. Mostra quanto sobra de verdade no fim do dia.**

![Três telas do app: painel do mês, comparação entre etanol e gasolina e manutenção prevista](imagens/capa.png)

> **O aplicativo oficial é privado.** Este repositório apresenta o projeto, com fotos das telas, tutoriais e uma demonstração separada, escrita do zero. O código oficial, o endereço do app e o banco de dados não estão aqui. As fotos são do app real, com um motorista e valores inventados. Dentro do app, o nome aparece como "Corridas".

**Ir para:** [Telas](#telas) · [O que ele faz](#o-que-o-app-faz) · [Tutoriais](#tutoriais) · [Demonstração](#rodar-a-demonstração) · [Como funciona](docs/como-funciona.md) · [Perguntas frequentes](docs/perguntas-frequentes.md)

## O problema
O app de corridas mostra quanto o motorista faturou, mas faturamento não é lucro. Combustível, pedágio, alimentação, manutenção e contas fixas saem do bolso depois, e quase ninguém soma tudo.

O Corrida Fácil junta essas contas num lugar só e responde a três perguntas:

- Quanto sobrou hoje e neste mês?
- Quanto vale a minha hora, e cada km rodado?
- Compensa abastecer com etanol ou gasolina?

## Telas

| Painel | Lançar o dia | Consumo |
|:---:|:---:|:---:|
| <img src="imagens/app/painel.png" width="250" alt="Painel com o lucro do mês e um gráfico por dia"> | <img src="imagens/app/lancar.png" width="250" alt="Formulário do dia com ganhos na Uber e na 99 e o lucro calculado"> | <img src="imagens/app/consumo.png" width="250" alt="Resultado indicando etanol, com o custo por km de cada combustível"> |
| Lucro, gastos, horas e km | O resultado aparece enquanto você digita | O combustível mais barato por km |

| Manutenção | Histórico | Relatório |
|:---:|:---:|:---:|
| <img src="imagens/app/manutencao.png" width="250" alt="Lista de manutenções com o km que falta e a data prevista"> | <img src="imagens/app/historico.png" width="250" alt="Lista de dias com faturamento, gastos e lucro"> | <img src="imagens/app/relatorio.png" width="250" alt="Tela de relatório com botões para baixar PDF e planilha"> |
| O que está perto de vencer | Todos os dias lançados | Para guardar, imprimir ou enviar |

Veja [todas as telas em tamanho maior](docs/telas.md), incluindo a versão para computador e o relatório em PDF.

## O que o app faz

| Área | Para que serve |
|---|---|
| **Painel** | Lucro, horas e km por dia, mês ou ano, com metas e contas a vencer |
| **Lançar o dia** | Ganhos na Uber, na 99 e por fora, jornada com pausas, km, abastecimentos e gastos |
| **Consumo** | Km/L real do carro, autonomia do tanque e comparação entre etanol e gasolina |
| **Carro** | Manutenções feitas e aviso das próximas, por km ou por data |
| **Histórico e relatórios** | Dias lançados, relatório em PDF e planilha CSV |
| **Ajustes** | Dados do carro, metas, contas fixas e cópia de segurança |

Ele instala na tela de início do celular, exige login e funciona sem internet: o que for lançado offline é gravado quando a conexão volta.

## Tutoriais

| Tutorial | Você aprende a |
|---|---|
| [1. Rodar a demonstração](docs/tutoriais/1-rodar-a-demonstracao.md) | Abrir a demonstração no computador e rodar os testes |
| [2. Usar o app no dia a dia](docs/tutoriais/2-usar-o-app.md) | Configurar, lançar o dia e ler os resultados |
| [3. Medir o consumo real do carro](docs/tutoriais/3-medir-o-consumo.md) | Descobrir o km/L e escolher o combustível |
| [4. Colocar na tela do celular](docs/tutoriais/4-instalar-no-celular.md) | Instalar um app web no iPhone e no Android |
| [5. Entender e mexer na demonstração](docs/tutoriais/5-mexer-na-demonstracao.md) | Trocar os dados e criar uma conta nova, com teste |

## Rodar a demonstração
Baixe em **Code → Download ZIP**, descompacte e abra `demo/index.html` no navegador. Não precisa instalar nada, e o que você digita não é salvo nem enviado.

![Demonstração com semana de exemplo, meta, manutenção, simulação de um dia, combustível e histórico](imagens/demo.png)

| | App oficial | Demonstração |
|---|:---:|:---:|
| Lucro do dia, por hora e por km | ✅ | ✅ |
| Histórico e planilha CSV | ✅ | semana de exemplo |
| Meta | dia, semana e mês | semana |
| Etanol ou gasolina | com o consumo medido | com o consumo digitado |
| Manutenção | por km e por data, com previsão | só por km |
| Login, banco de dados e uso offline | ✅ | — |
| Autonomia, contas fixas e PDF | ✅ | — |

## O que tem neste repositório

```
corrida-facil/
├── demo/           demonstração: página, estilo, contas e dados fictícios
├── testes/         testes automáticos das contas
├── exemplos/       planilha gerada pela demonstração
├── docs/           telas, funcionamento, privacidade, perguntas e tutoriais
└── imagens/        fotos do app e da demonstração
```

**Feito com:** HTML, CSS e JavaScript, sem framework. O app oficial também usa Supabase (login e banco PostgreSQL) e service worker para o modo offline.

## Licença
Todos os direitos reservados. Você pode ver o código e rodar a demonstração para estudo. Copiar, republicar ou usar comercialmente exige autorização. Veja [LICENSE](LICENSE).

Uber e 99 são marcas dos seus donos. Este projeto não tem ligação com elas.

Criado por **Gustavo Pinheiro de Lima** · [@Gustavoopl](https://github.com/Gustavoopl)
