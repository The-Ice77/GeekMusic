# 📓 Diário de Bordo — GeekMusic

## 📌 Informações Gerais do Projeto
* **Projeto:** GeekMusic — Página de Divulgação e Catálogo Interativo de Músicas Geek
* **Disciplina:** Design Web 1M
* **Integrantes do Grupo:**
  * Davi Gomes Suassuna
  * Luis Felipe Torres Josue
  * Jusdfran Medeiros Do Nascimento
  * João Victor Sales de Azevedo Silva
* **Repositório:** [https://github.com/The-Ice77/GeekMusic.git](https://github.com/The-Ice77/GeekMusic.git)
* **Video Apresentativo:** [https://github.com/The-Ice77/GeekMusic.git](https://github.com/The-Ice77/GeekMusic.git](https://drive.google.com/file/d/1E-J15la_SIvLkolwfi7mdii1wLxYHors/view?usp=sharing)
---

## 📋 Registro de Atividades e Uso de IA (Modelo Oficial)

| Data | Integrantes envolvidos | O que foi feito | Uso de IA | Decisão do grupo |
| :---: | :--- | :--- | :--- | :--- |
| **17/09** | Todos os integrantes | Detalhamento inicial do projeto (`Planejamento de Projeto.pdf`). Definição de tema, público-alvo, seções da página, componentes simples e compostos. | Consulta sobre boas práticas de organização de requisitos para landing pages musicais. | Escolhemos focar na comunidade de rap geek e anime, estruturando 7 seções principais e os componentes BEM necessários. |
| **24/09** | Todos os integrantes | Criação das estruturas padrões em HTML. Esboço das marcações da página principal (`index.html`) e catálogo (`componentes.html`). | Pedimos sugestões de estrutura semântica para cards e navegação. | Adotamos tags semânticas (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) e preparamos os containers. |
| **07/10** | Todos os integrantes | Discussão da identidade visual, definição da paleta de cores (foco em tons roxos) e especificações do wireframe (`docs/wireframe.md`). | Consulta sobre contraste e harmonização de paleta roxa com fundo claro. | Optamos por manter o modo claro com tons roxos (`#7c3aed`, `#2e1065`, `#f8f7ff`) e cantos arredondados, evitando estética escura genérica. |
| **13/10** | Todos os integrantes | Início da implementação do CSS (`css/style.css`), valores padrões e configuração de variáveis globais (`:root`). | Apoio na estruturação inicial de variáveis CSS e sintaxe da metodologia BEM. | O grupo definiu as variáveis de cores e espaçamentos, iniciando a codificação dos componentes simples. |
| **20/10** | Todos os integrantes | Conclusão da base do CSS: estilização com Flexbox dos componentes compostos (Navbar, Formulário de Inscrição e Rodapé). | Dúvidas pontuais sobre alinhamento com `justify-content` e `flex-wrap`. | Ajustamos a Navbar e o Rodapé para ocuparem 100% da largura da tela, com conteúdo interno centralizado em container. |
| **24/10** | Todos os integrantes | Curadoria e seleção de cantores, músicas geek reais e refinamento dos cards e badges. | Nenhum. | Escolhemos artistas conhecidos da cena nacional (Tauz, 7 Minutoz, M4rkim) para tornar a página viva, realista e autoral. |
| **31/10** | Todos os integrantes | Criação do repositório oficial no GitHub (`Initial commit`) e preparação da unificação dos arquivos. | Nenhum. | Centralizamos o código trabalhado separadamente durante o mês no repositório final. |
| **01/11** | Todos os integrantes | Organização das pastas, subida dos PDFs de planejamento e documentação do wireframe no repositório. | Formatação do wireframe em representação textual/markdown. | Mantivemos a árvore de diretórios rigorosamente alinhada com as recomendações da disciplina (`css/`, `docs/`, `imagens/`). |
| **02/11** | Todos os integrantes | Mutirão de refinamento da Parte 1: ajuste das logos recortadas, unificação dos arquivos, README e diário de bordo atualizados. | Revisão de código, ajuste de referências de variáveis no CSS e estruturação da documentação. | O grupo refinou manualmente os estilos e finalizou a primeira entrega. |
| **15/12 (Terça-feira)** | Todos os integrantes | Início das implementações da Parte 2: criação de `js/script.js`, modelagem do array de objetos com as 6 músicas do catálogo, adaptação semântica do `index.html`, inclusão do formulário de busca e primeira versão da renderização dinâmica em JS. | Aconselhamento de como expandir o projeto anterior dentro da capacidade do grupo e apoio na organização inicial da estrutura e das funções em JavaScript. | Decidimos reaproveitar a base visual do GeekMusic e concentrar o JavaScript em um catálogo interativo com busca e painel de detalhes expansível, seguindo as Aulas 12 e 13. |
| **16/12 (Quarta-feira)** | Todos os integrantes | Simplificação do `js/script.js` em funções nomeadas mais enxutas e legíveis, conclusão da busca (campo vazio, sem resultados e restauração), expansão de detalhes com `hidden` + `aria-expanded`, favoritos e autores, ajustes de layout com Flexbox para compactar os cards, atualização de `componentes.html`, `README.md`, fusão na estrutura principal e rodada de testes (teclado, ARIA e `320 px`). | Ajuda na criação e simplificação das funções em JavaScript, na organização dos novos componentes e na rodada de testes da interface. | Optamos por manter as descrições das músicas dentro do painel expansível de detalhes e usar Flexbox com largura fixa de `300 px` por card para não alongar a página nem esticar cards ao filtrar. |

---

## 💡 Detalhamento do Uso de IA (Conforme Diretrizes do Manual)

1. **Ferramentas utilizadas:** Assistentes de inteligência artificial generativa (Google Antigravity / Gemini).
2. **Como a IA foi utilizada na Parte 2:**
   * **Aconselhamento de escopo:** orientação sobre como expandir o projeto anterior do GeekMusic para cumprir todas as diretrizes da Parte 2 de forma compatível com o que foi ensinado em aula e com a capacidade do grupo.
   * **Apoio no desenvolvimento em JavaScript:** ajuda na criação e organização das funções nomeadas, eventos com `addEventListener`, controle de estado e coerência com atributos ARIA (`aria-expanded` e `aria-pressed`).
   * **Organização do projeto:** auxílio na separação e integração dos arquivos na estrutura principal do repositório (`index.html`, `componentes.html`, `css/style.css`, `js/script.js` e `docs/`).
   * **Rodada de testes:** apoio na verificação dos cenários de uso (busca vazia, sem resultados, restauração, teclado, atributos ARIA e responsividade em `320 px`).
3. **Decisão final adotada:**
   * Todo o código HTML, CSS e JavaScript foi revisado, simplificado, compreendido e testado pelos integrantes do grupo para apresentação e entrega final.
