# 5. Entender e mexer na demonstração

Para estudar o código no seu computador. A [licença](../../LICENSE) não permite publicar versões modificadas. [Voltar aos tutoriais](../../README.md#tutoriais)

## Quem faz o quê

| Arquivo | Papel |
|---|---|
| `demo/index.html` | Estrutura da página |
| `demo/estilo.css` | Cores e layout |
| `demo/dados-ficticios.js` | Semana e serviços inventados |
| `demo/calculos.js` | As contas, sem mexer na tela |
| `demo/app.js` | Lê os campos, chama as contas e mostra o resultado |

As contas ficam separadas da tela por um motivo: assim dá para testá-las sem abrir o navegador.

## Trocar os dados
Abra `demo/dados-ficticios.js` e edite uma linha:

```js
{ dia: 'Seg', ganhos: 210, combustivel: 62, outrosGastos: 18, km: 148, inicio: '07:00', fim: '15:30', pausa: 45 },
```

Use ponto nos centavos (`62.50`) e `pausa` em minutos. Salve e recarregue a página: o painel, a meta e o histórico mudam juntos.

## Trocar as cores
As cores ficam no começo de `demo/estilo.css`:

```css
:root { --verde: #0d6b49; --ambar: #f2b632; }
```

## Criar uma conta nova
Exemplo: quanto do ganho foi embora em combustível.

**1.** Em `demo/calculos.js`, acima da linha `const api`, escreva a função:

```js
function parteDoCombustivel(dia) {
  const ganhos = numero(dia.ganhos);
  return ganhos > 0 ? Math.round((numero(dia.combustivel) / ganhos) * 100) : null;
}
```

**2.** Acrescente `parteDoCombustivel` na lista do `const api`.

**3.** Em `testes/calculos.test.js`, inclua o nome no `require` do topo e escreva o teste no fim:

```js
test('parte do combustível em porcentagem', () => {
  assert.equal(parteDoCombustivel({ ganhos: 200, combustivel: 50 }), 25);
  assert.equal(parteDoCombustivel({ ganhos: 0, combustivel: 50 }), null);
});
```

**4.** Rode `npm test`. Devem passar 8 testes.

O segundo caso evita a divisão por zero, que é o erro mais comum nesse tipo de conta.
