# GeekMusic — Interface Web Interativa (Parte 2)

> Catálogo interativo de músicas geek desenvolvido com HTML semântico, CSS (metodologia BEM) e JavaScript puro para a disciplina **Design Web 1M**.

## Integrantes do Grupo
- Davi Gomes Suassuna
- João Victor Sales de Azevedo Silva
- Jusdfran Medeiros Do Nascimento
- Luis Felipe Torres Josue

---

## Tema e Objetivo da Interface
- **Tema:** Catálogo interativo de músicas e artistas da cena geek brasileira (raps de anime, trilhas e produções autorais).
- **Objetivo:** Evoluir o portal **GeekMusic** aplicando JavaScript puro para gerenciar dados em um array de objetos, renderizar cards dinamicamente no DOM, realizar buscas por texto com tratamento de estados e controlar interações acessíveis (expansão de detalhes e marcação de favoritos/seguidores) mantendo coerência entre interface, estado e atributos ARIA.

---

## Funcionalidades Implementadas
1. **Catálogo dinâmico (`js/script.js`):**
   - Array de objetos `musicas` com 6 registros (`id`, `titulo`, `artista`, `anime`, `categoria`, `destaque`, `badgeTipo`, `ano`, `duracao`, `imagem`, `descricao`, `favorita`).
   - Renderização dinâmica dos cards no container `#lista-musicas` via `criarCardMusica` e `renderizarMusicas`.
   - Resumo em tempo real exibindo quantidade de músicas na tela e total de favoritas (`atualizarResumo`).
2. **Busca por texto e tratamento de resultados:**
   - Formulário acessível com `<label>`, campo de pesquisa (`#campo-busca`), botão **Buscar** e botão **Mostrar todas**.
   - Filtro sem distinção de maiúsculas/minúsculas (`buscarMusicas`), pesquisando por título, artista, anime, categoria ou descrição.
   - Orientação ao usuário quando o campo é enviado vazio.
   - Mensagem informativa quando não há resultados encontrados, com opção de restaurar o catálogo completo via **Mostrar todas** (`mostrarTodas`).
3. **Interações de estado e acessibilidade (ARIA):**
   - **Expandir detalhes (`Ver detalhes` / `Ocultar detalhes`):** utiliza a função reutilizável `definirVisibilidade`, alternando a propriedade nativa `.hidden` do painel e sincronizando `aria-expanded` (`"true"` / `"false"`) e `aria-controls`.
   - **Favoritar músicas (`Favoritar` / `Favoritada ★`):** alterna o estado `musica.favorita`, atualiza `aria-pressed`, aplica destaque visual (`.btn--favorited`) e recalcula o contador no resumo mesmo durante buscas filtradas.
   - **Autores em Destaque:** botões **Seguir / Seguindo ✓** (`aria-pressed`) e **Saiba Mais / Ocultar** reutilizando `definirVisibilidade`.
   - **Formulário de Cadastro:** validação e exibição de feedback em tela sem recarregar a página (`enviarCadastro` / `limparCadastro`).
4. **Acessibilidade e Responsividade:**
   - Navegação completa por teclado (`Tab`, `Enter`, `Espaço`) com foco visível (`:focus-visible`) em botões, links e campos.
   - Layout com Flexbox (`flex-wrap`, cards compactos de `300 px`) adaptado para telas menores, incluindo largura de `320 px`.

---

## Componentes Reaproveitados da Parte 1
Conforme permitido pelas diretrizes do projeto, foram reaproveitados e adaptados componentes visuais da primeira entrega do GeekMusic:
- Paleta de cores em tons roxos e variáveis CSS globais (`:root` em `css/style.css`).
- Metodologia **BEM** e componentes base: `.navbar`, `.hero`, `.card`, `.badge`, `.btn`, `.form-field`, `.registration-form` e `.footer`.
- Acervo de imagens da pasta `imagens/` (logotipos, capas de músicas e fotos dos autores).

---

## Estrutura de Arquivos

```text
GeekMusic/
├── README.md
├── index.html
├── componentes.html
├── css/
│   └── style.css
├── docs/
│   ├── diario-de-bordo.md
│   ├── Documentação.md
│   ├── Planejamento de Projeto.pdf
│   ├── PROJETO.pdf
│   └── wireframe.md
├── js/
│   └── script.js
└── imagens/
    ├── Akatsuki.avif
    ├── Anirap.jpeg
    ├── Circo dos Horrores 3 Banner.avif
    ├── Lucas ART.avif
    ├── MVP Banner.avif
    ├── Player Tauz.jpeg
    ├── Rei dos Piratas.avif
    ├── Sukuna Music.avif
    ├── Zanguetsu.avif
    ├── logo-cropped.png
    ├── logo-white-cropped.png
    ├── logo-white.png
    └── logo.png
```

---

## Instruções para Executar o Projeto
1. Abra a pasta do projeto (`GeekMusic/`) no editor de código ou terminal.
2. Abra o arquivo `index.html` diretamente no navegador ou utilize uma extensão como o **Live Server** no VS Code (ou um servidor local, como `python -m http.server`).
3. Para visualizar o catálogo atualizado de componentes reutilizáveis e interativos, abra `componentes.html`.
4. Não há dependências externas, backend ou banco de dados; todo o funcionamento ocorre no navegador com HTML, CSS e JavaScript puro.

---

## Divisão de Responsabilidades e Contribuições Individuais
*(Sugestão de divisão para revisão do grupo e apresentação em vídeo — ajustem conforme a divisão final da equipe antes do envio)*

- **Davi Gomes Suassuna:** Estruturação semântica do `index.html`, modelagem do array de objetos `musicas` e validação de rótulos/atributos ARIA.
- **João Victor Sales de Azevedo Silva:** Organização do `css/style.css` (Flexbox responsivo, `:focus-visible`, estados `.btn--favorited`/`.btn--following`), atualização de `componentes.html` e integração da renderização dinâmica (`criarCardMusica` e `renderizarMusicas`).
- **Jusdfran Medeiros Do Nascimento:** Implementação da lógica de busca por texto (`buscarMusicas` e `mostrarTodas`) e mensagens de feedback ao usuário (`exibirMensagem` e `limparMensagem`).
- **Luis Felipe Torres Josue:** Implementação do controle de estado e acessibilidade (`definirVisibilidade`, `alternarFavorita`, `configurarAutores` e `enviarCadastro`) e testes de teclado/responsividade.

---

## Checklist dos Testes Realizados
- [x] Carregamento inicial renderiza dinamicamente as 6 músicas do array e exibe o resumo `Exibindo 6 de 6 músicas • 0 favoritadas`.
- [x] Busca com termo válido (ex.: `M4rkim`) filtra os cards corretamente e informa a quantidade encontrada.
- [x] Busca com campo vazio orienta o usuário a digitar um termo sem quebrar a listagem.
- [x] Busca sem resultados exibe aviso claro e permite restaurar a lista completa ao clicar em **Mostrar todas**.
- [x] Botão **Ver detalhes / Ocultar detalhes** abre e fecha o painel mantendo `hidden` e `aria-expanded` sincronizados.
- [x] Botão **Favoritar / Favoritada ★** atualiza `aria-pressed`, visual do botão e contador de favoritas (inclusive ao restaurar busca).
- [x] Seção **Autores em Destaque** alterna estados de **Seguir** e **Saiba Mais** corretamente.
- [x] Formulário de cadastro exibe feedback sem recarregar a página.
- [x] Navegação por teclado (`Tab`, `Enter`, `Espaço`) com foco visível funcionando em todos os controles.
- [x] Layout verificado em `320 px` de largura sem quebra ou barra de rolagem horizontal.
- [x] Console do navegador sem erros durante o carregamento e as interações.

---

## Registro do Uso de IA
- **Ferramenta utilizada:** Assistente de IA (Google Antigravity / Gemini).
- **Como foi utilizada:**
  - **Aconselhamento de escopo:** orientação sobre como expandir o projeto anterior do GeekMusic para atender às diretrizes da Parte 2 de forma compatível com o conteúdo ensinado em aula e com a capacidade do grupo.
  - **Apoio no desenvolvimento em JavaScript:** auxílio na estruturação do código em funções nomeadas, registro de eventos com `addEventListener`, controle de estado e coerência com atributos ARIA.
  - **Organização do projeto:** apoio na organização das pastas e arquivos do projeto (`css/`, `js/`, `docs/`, `imagens/`).
  - **Rodada de testes:** auxílio na verificação das interações da interface (busca, expansão de detalhes, favoritos, acessibilidade por teclado e responsividade em `320 px`).
- **Responsabilidade do grupo:** Todo o código HTML, CSS e JavaScript foi revisado, compreendido, adaptado e testado pelos integrantes para apresentação e entrega final.

---

## Link da Apresentação em Vídeo
> https://drive.google.com/file/d/1E-J15la_SIvLkolwfi7mdii1wLxYHors/view?usp=drivesdk  
> *Lembrete: verificar se o link está acessível ao professor sem necessidade de solicitar permissão.*
