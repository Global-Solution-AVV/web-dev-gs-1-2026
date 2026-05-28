# AI.md — Registro de Uso de Inteligência Artificial

Este arquivo documenta todas as interações com ferramentas de Inteligência Artificial durante o desenvolvimento do projeto, conforme exigido pelos critérios de avaliação da disciplina de Web Development.

---

## Interação 1 — Implementação do Quiz

**O que foi solicitado para a IA:**
Implementar a feature de Quiz com 10 perguntas sobre o tema do projeto (extensão do gelo marinho, efeito albedo, satélites polares, NSIDC, impacto do degelo nas correntes oceânicas, cidades costeiras em risco e Acordo de Paris), utilizando apenas JavaScript puro, com exibição do resultado final.

**O que a IA retornou:**

- Criação do arquivo `src/js/quiz.js` com array de 10 perguntas (cada uma com 4 opções e índice da resposta correta), lógica de navegação entre perguntas, destaque visual de acerto/erro ao selecionar opção, barra de progresso, contador de pergunta e tela de resultado com pontuação e feedback textual baseado no desempenho.
- Adição de nova seção HTML `#quiz` (seção 07) ao `index.html` com três estados: tela inicial (`quiz-start`), tela de pergunta (`quiz-question`) e tela de resultado (`quiz-result`).
- Link de navegação "Quiz" adicionado ao navbar.
- Estilos CSS para todo o componente adicionados ao `style.css`, seguindo a identidade visual existente (paleta navy/ice blue, border-radius, transições).
- Tag `<script src="src/js/quiz.js">` inserida antes do fechamento do `</body>`.

**O que foi alterado ou rejeitado e o motivo:**
A solucao foi parcialmente rejeitada. A IA nao conseguiu implementar a logica de navegação entre as telas do quiz, essa logica foi implementada manualmente.

---

## Interação 2 — Implementação da troca de tema (Theme Switcher)

**O que foi solicitado para a IA:**
Implementar a feature de troca de tema com 3 opções: claro (branco/azul), escuro (navy/gelo) e alto contraste (preto/ciano), acionadas por botões na página.

**O que a IA retornou:**

- Criação do arquivo `src/js/theme.js` com função `applyTheme(theme)` que aplica o atributo `data-theme` no elemento `<html>`, persiste a escolha no `localStorage` e atualiza o estado `aria-pressed` e a classe `theme-btn--active` nos botões.
- Três botões de tema adicionados ao navbar no `index.html` dentro de um `<div class="theme-switcher">`, com `data-theme-value` (`dark`, `light`, `high-contrast`), `aria-label` e `title`.
- CSS adicionado ao `style.css` para os botões do switcher (círculos coloridos com borda ativa) e para os dois temas alternativos via seletores `html[data-theme="light"]` e `html[data-theme="high-contrast"]`, sobrescrevendo variáveis CSS e estilos de componentes com valores hardcoded (navbar, hero, benefit-card, footer, quiz).
- Tag `<script src="src/js/theme.js">` inserida no `index.html`.

**O que foi alterado ou rejeitado e o motivo:**
Nenhuma parte foi rejeitada. A solução foi aceita integralmente e integrada ao projeto pois a IA conseguiu implementar a logica de troca de tema e persistencia da escolha no localStorage.
