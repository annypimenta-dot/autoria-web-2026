# Documento Explicativo — VitaBalance

## Nome do projeto e integrantes
* **Nome do projeto:** VitaBalance
* **Integrantes:** Anny Beatriz Acioly Pimenta
* **Disciplina:** Autoria Web (4º Bimestre) — Professora Priscilla Suene

---

## Proposta:
O **VitaBalance** é um site de saúde e bem-estar criado para ajudar estudantes e jovens adultos a organizarem hábitos saudáveis no dia a dia, como beber água, fazer alongamentos, ler e dormir bem. Ele funciona como um guia prático com um checklist diário interativo, onde o usuário marca o que já cumpriu e acompanha o seu progresso na rotina.

---

## Justificativa: 
Escolhi o tema **Saúde e Bem-estar** porque muitos estudantes passam horas sentados estudando ou usando o computador e acabam esquecendo de cuidados básicos com o corpo e a mente. O site atende à necessidade de ter uma ferramenta simples, leve e sem distrações para lembrar e acompanhar essas pequenas metas diárias.

---

## Paleta de cores: cores escolhidas e seus significados
Optamos por trabalhar com tons de verde combinados com branco e cinza escuro para deixar o visual calmo e agradável:
* **Verde Floresta (`#14532D`) e Verde Escuro (`#1F6E43`):** usados nos títulos, na logo e no rodapé. Transmitem equilíbrio, natureza, saúde e dão destaque às informações principais.
* **Verde Esmeralda (`#2E8B57`):** usado nos botões principais e na barra de progresso. Representa vitalidade, renovação e chama atenção para as ações do usuário.
* **Verde Menta (`#DCFCE7`) e Fundo Claro (`#F2FBF5`):** aplicados nos fundos das seções e etiquetas para trazer leveza e evitar o cansaço visual.
* **Branco (`#FFFFFF`) e Grafite (`#1E293B`):** usados nos cards e nos textos para garantir bom contraste e facilitar a leitura.

---

## Tipografia: fontes, legibilidade e hierarquia
Para manter a leitura clara e organizar bem os níveis de informação na tela, escolhemos duas fontes do Google Fonts:
* **Poppins (Títulos e Logo):** usada nos cabeçalhos (`H1`, `H2`, `H3`) em negrito para criar hierarquia visual e destacar o início de cada seção e card.
* **Inter (Textos, Menus e Botões):** escolhida para os parágrafos, links de navegação e itens do checklist por ser uma fonte limpa, moderna e de excelente legibilidade tanto em telas grandes quanto no celular.

---

## Organização: páginas, seções e navegação
O site foi dividido em 4 páginas HTML interligadas por um menu fixo no topo (`<header>`) e links rápidos no rodapé (`<footer>`):
1. **Início (`index.html`):** conta com uma seção inicial de apresentação (*Hero*), 3 cards resumindo os benefícios de acompanhar hábitos saudáveis e um banner de chamada para o checklist.
2. **Pilares (`pilares.html`):** apresenta uma barra de filtros e 6 cards de hábitos divididos por categoria (Hidratação, Sono, Mente e Movimento), com botão para enviar o hábito direto para o checklist.
3. **Checklist (`checklist.html`):** concentra a ferramenta principal do site, com barra de progresso, formulário para adicionar novos hábitos, lista de tarefas e botões de controle.
4. **Sobre (`sobre.html`):** traz uma seção explicando a missão do projeto e um formulário de contato para envio de sugestões de novos hábitos.

vitabalance/
├── index.html          # Página inicial (porta de entrada do site)
├── pilares.html        # Página educativa com filtro por categoria
├── checklist.html      # Página interativa do checklist diário
├── sobre.html          # Página institucional e formulário de contato
├── css/
│   └── style.css       # Folha de estilos e responsividade de todo o site
├── js/
│   └── script.js       # Lógica do checklist, filtros, menu mobile e validação
└── README.md           # Apresentação técnica do projeto no GitHub

---

## Responsividade e recursos de JavaScript
* **Responsividade:** O layout foi montado com **CSS Grid** e **Flexbox**, além de *Media Queries* (`@media`). No computador, os cards ficam alinhados em 3 colunas; em tablets, passam para 2 colunas; e no celular, ficam em 1 coluna, enquanto o menu superior se transforma em um botão compacto (`Menu`) para evitar rolagem horizontal.
* **Recursos de JavaScript:**
  * **Checklist interativo:** permite adicionar novos hábitos, marcar ou desmarcar tarefas concluídas e remover itens, atualizando a barra de porcentagem automaticamente e salvando tudo no navegador (`localStorage`).
  * **Filtro de categorias:** na página Pilares, mostra ou esconde os cards conforme o botão clicado (Todos, Hidratação, Sono, Mente ou Movimento) sem recarregar a página.
  * **Atalho entre páginas:** ao clicar em "Adicionar ao Checklist" nos cards de Pilares, o hábito é salvo e o usuário é levado direto para a aba Checklist.
  * **Validação de formulário:** na página Sobre, verifica se nome, e-mail e mensagem foram preenchidos corretamente antes de confirmar o envio.
  * **Menu mobile:** abre e fecha a navegação em telas de celular.

---

## Link do protótipo e link do site publicado
* **Link do protótipo (Figma):** (https://www.figma.com/design/0od6X9tpBvOT87oq9HSJ0r/VitaBalance?node-id=0-1&t=MqZVXssX5y9AZkT9-1)
* **Link do site publicado (GitHub Pages):** https://annypimenta-dot.github.io/autoria-web-2026/
