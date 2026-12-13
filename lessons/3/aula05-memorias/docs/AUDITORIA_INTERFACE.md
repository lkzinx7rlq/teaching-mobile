# M1 — Scanner de Barreiras

**Regra:** durante os primeiros 60 segundos, não altere o código. Use o app.

| # | Barreira observada | Evidência concreta | Quem pode ser prejudicado? | Prioridade |
|---|---|---|---|---|
| 1 | Falta de imagem ilustrativa | Os cartões apresentavam somente textos. | Usuários que se orientam por elementos visuais. | Média |
| 2 | Área de toque sem tamanho mínimo explícito | O código não definia altura mínima de 48 dp. | Pessoas com dificuldades motoras. | Alta |
| 3 | Organização visual limitada | Os textos não estavam agrupados com View e Flexbox explícitos. | Usuários com dificuldades de leitura. | Média |
| 4 | Falta de feedback visual ao pressionar | O código não utilizava o estado pressed para dar retorno visual. | Usuários com dificuldade de perceber a interação. | Alta |

## Duas barreiras que vamos corrigir primeiro

1. Adicionar uma imagem ilustrativa local aos cartões.
2. Melhorar o tamanho e a acessibilidade da área de toque.

## Perguntas de apoio

- O que parece acionável?
- O toque dá uma resposta perceptível?
- Algum estado importante depende só de cor?
- O conteúdo está apertado ou sem hierarquia?
- A ação teria um nome compreensível para um leitor de tela?
- O alvo de toque parece pequeno?

## Resultados das melhorias

Foram adicionadas imagens locais, organização com View e Flexbox, feedback visual ao toque, altura mínima de 48 dp e propriedades de acessibilidade.

O aplicativo foi testado no navegador, mantendo o funcionamento da seleção e da exibição dos detalhes.

O checkpoint formativo apresentou resultado de 5/5. O teste cruzado por pares e o teste em Android real permanecem pendentes.