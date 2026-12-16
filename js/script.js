// Dados do catálogo (array de objetos)
const musicas = [
    {
        id: 1,
        titulo: 'Rap da Akatsuki',
        artista: '7 Minutoz',
        anime: 'Naruto',
        categoria: 'Mais Ouvida',
        destaque: '#1 Ranking',
        badgeTipo: 'ranking',
        ano: 2020,
        duracao: '10:34',
        imagem: 'imagens/Akatsuki.avif',
        descricao: 'Clássico dos 7Minutoz reunindo os membros da Akatsuki em um dos maiores sucessos do rap geek nacional.',
        favorita: false
    },
    {
        id: 2,
        titulo: 'Rei dos Piratas',
        artista: 'Enygma',
        anime: 'One Piece',
        categoria: 'Mais Ouvida',
        destaque: '#2 Ranking',
        badgeTipo: 'ranking',
        ano: 2021,
        duracao: '04:22',
        imagem: 'imagens/Rei dos Piratas.avif',
        descricao: 'Inspirada em Monkey D. Luffy, a faixa de Enygma traduz a aventura e a determinação dos Chapéus de Palha.',
        favorita: false
    },
    {
        id: 3,
        titulo: 'Sukuna - Rei das Maldições',
        artista: 'M4rkim',
        anime: 'Jujutsu Kaisen',
        categoria: 'Mais Ouvida',
        destaque: '#3 Ranking',
        badgeTipo: 'ranking',
        ano: 2023,
        duracao: '04:15',
        imagem: 'imagens/Sukuna Music.avif',
        descricao: 'Faixa intensa de M4rkim que retrata a imponência e o domínio de Ryomen Sukuna em Jujutsu Kaisen.',
        favorita: false
    },
    {
        id: 4,
        titulo: 'Circo dos Horrores 3',
        artista: 'Lucas ART, Gabriel Rodrigues e Anirap',
        anime: 'Saga Circo dos Horrores',
        categoria: 'Lançamento',
        destaque: 'Lançamento',
        badgeTipo: 'success',
        ano: 2025,
        duracao: '07:48',
        imagem: 'imagens/Circo dos Horrores 3 Banner.avif',
        descricao: 'Sequência da saga Circo dos Horrores reunindo colaborações marcantes de artistas da cena geek.',
        favorita: false
    },
    {
        id: 5,
        titulo: 'MVP',
        artista: 'Basara',
        anime: 'Blue Lock',
        categoria: 'Lançamento',
        destaque: 'Lançamento',
        badgeTipo: 'success',
        ano: 2025,
        duracao: '04:08',
        imagem: 'imagens/MVP Banner.avif',
        descricao: 'Representando os mestres da Liga NEL, Basara destaca o ponto forte de cada atacante da obra.',
        favorita: false
    },
    {
        id: 6,
        titulo: 'Verdadeira Zangetsu',
        artista: 'M4rkim',
        anime: 'Bleach',
        categoria: 'Lançamento',
        destaque: 'Lançamento',
        badgeTipo: 'success',
        ano: 2025,
        duracao: '04:30',
        imagem: 'imagens/Zanguetsu.avif',
        descricao: 'Continuação da homenagem a Ichigo Kurosaki explorando o despertar de sua verdadeira força em Bleach.',
        favorita: false
    }
];

let listaAtual = musicas;

// Seleção dos elementos da página
const listaMusicas = document.getElementById('lista-musicas');
const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const btnMostrarTodas = document.getElementById('btn-mostrar-todas');
const resumoCatalogo = document.getElementById('resumo-catalogo');
const mensagemBusca = document.getElementById('mensagem-busca');
const formCadastro = document.getElementById('form-cadastro');
const mensagemCadastro = document.getElementById('mensagem-cadastro');

// Mensagens de feedback
function exibirMensagem(elemento, texto, tipo) {
    elemento.className = 'feedback-message feedback-message--' + tipo;
    elemento.textContent = texto;
    elemento.hidden = false;
}

function limparMensagem(elemento) {
    elemento.textContent = '';
    elemento.className = 'feedback-message';
    elemento.hidden = true;
}

// Função reutilizável de estado e ARIA (primeiro altera hidden, depois aria-expanded)
function definirVisibilidade(painel, botao, visivel, textoAbrir, textoFechar) {
    painel.hidden = !visivel;
    botao.setAttribute('aria-expanded', String(visivel));
    botao.textContent = visivel ? textoFechar : textoAbrir;
}

// Resumo e favoritos
function atualizarResumo(quantidade) {
    const favoritadas = musicas.filter(function (musica) {
        return musica.favorita;
    }).length;

    const textoMusica = quantidade === 1 ? 'música' : 'músicas';
    const textoFavorita = favoritadas === 1 ? 'favoritada' : 'favoritadas';

    resumoCatalogo.textContent =
        `Exibindo ${quantidade} de ${musicas.length} ${textoMusica} • ${favoritadas} ${textoFavorita}`;
}

function alternarFavorita(musica, botao) {
    musica.favorita = !musica.favorita;
    botao.setAttribute('aria-pressed', String(musica.favorita));
    botao.textContent = musica.favorita ? 'Favoritada ★' : 'Favoritar';
    botao.classList.toggle('btn--favorited', musica.favorita);
    botao.classList.toggle('btn--primary', !musica.favorita);
    atualizarResumo(listaAtual.length);
}

// Renderização dos cards de música
function criarCardMusica(musica) {
    const card = document.createElement('article');
    card.className = 'card card--music';

    const classeFavorita = musica.favorita ? 'btn--favorited' : 'btn--primary';
    const textoFavorita = musica.favorita ? 'Favoritada ★' : 'Favoritar';

    card.innerHTML = `
        <img class="card__image" src="${musica.imagem}" alt="Capa da música ${musica.titulo}">
        <div class="card__badges">
            <span class="badge badge--${musica.badgeTipo}">${musica.destaque}</span>
            <span class="badge badge--city">${musica.categoria}</span>
        </div>
        <h3 class="card__title">${musica.titulo}</h3>
        <p class="card__meta">${musica.artista} • ${musica.anime}</p>
        <div id="detalhes-musica-${musica.id}" class="card__details" hidden>
            <p class="card__details-item card__details-meta">Ano: ${musica.ano} | Duração: ${musica.duracao}</p>
            <p class="card__details-item">${musica.descricao}</p>
        </div>
        <div class="card__actions">
            <button type="button" class="btn ${classeFavorita} card__button" data-favoritar aria-pressed="${musica.favorita}">${textoFavorita}</button>
            <button type="button" class="btn btn--secondary card__button" data-detalhes aria-expanded="false" aria-controls="detalhes-musica-${musica.id}">Ver detalhes</button>
        </div>
    `;

    const painel = card.querySelector('.card__details');
    const botaoFavoritar = card.querySelector('[data-favoritar]');
    const botaoDetalhes = card.querySelector('[data-detalhes]');

    botaoFavoritar.addEventListener('click', function () {
        alternarFavorita(musica, botaoFavoritar);
    });

    botaoDetalhes.addEventListener('click', function () {
        definirVisibilidade(painel, botaoDetalhes, painel.hidden, 'Ver detalhes', 'Ocultar detalhes');
    });

    return card;
}

function renderizarMusicas(lista) {
    listaAtual = lista;
    listaMusicas.innerHTML = '';

    for (const musica of lista) {
        listaMusicas.appendChild(criarCardMusica(musica));
    }

    atualizarResumo(lista.length);
}

// Busca por texto e restauração da lista
function buscarMusicas(evento) {
    evento.preventDefault();
    const termo = campoBusca.value.trim().toLowerCase();

    if (termo === '') {
        exibirMensagem(mensagemBusca, 'Digite o nome de uma música, artista, anime ou categoria para pesquisar.', 'warning');
        campoBusca.focus();
        return;
    }

    const resultados = musicas.filter(function (musica) {
        const texto = `${musica.titulo} ${musica.artista} ${musica.anime} ${musica.categoria} ${musica.descricao}`.toLowerCase();
        return texto.includes(termo);
    });

    renderizarMusicas(resultados);

    if (resultados.length === 0) {
        exibirMensagem(mensagemBusca, `Nenhuma música encontrada para "${campoBusca.value.trim()}". Clique em "Mostrar todas" para restaurar o catálogo.`, 'warning');
    } else {
        const textoResultado = resultados.length === 1 ? 'resultado encontrado' : 'resultados encontrados';
        exibirMensagem(mensagemBusca, `${resultados.length} ${textoResultado} para "${campoBusca.value.trim()}".`, 'info');
    }
}

function mostrarTodas() {
    campoBusca.value = '';
    limparMensagem(mensagemBusca);
    renderizarMusicas(musicas);
}

// Interação dos autores em destaque
function configurarAutores() {
    const botoesSeguir = document.querySelectorAll('[data-seguir]');
    const botoesDetalhes = document.querySelectorAll('[data-autor-detalhes]');

    for (const botao of botoesSeguir) {
        botao.addEventListener('click', function () {
            const seguindo = botao.getAttribute('aria-pressed') === 'true';
            const novoEstado = !seguindo;
            botao.setAttribute('aria-pressed', String(novoEstado));
            botao.textContent = novoEstado ? 'Seguindo ✓' : 'Seguir';
            botao.classList.toggle('btn--following', novoEstado);
            botao.classList.toggle('btn--primary', !novoEstado);
        });
    }

    for (const botao of botoesDetalhes) {
        const painel = document.getElementById(botao.getAttribute('aria-controls'));
        if (painel) {
            botao.addEventListener('click', function () {
                definirVisibilidade(painel, botao, painel.hidden, 'Saiba Mais', 'Ocultar');
            });
        }
    }
}

// Cadastro com feedback sem recarregar a página
function enviarCadastro(evento) {
    evento.preventDefault();
    const nome = document.getElementById('form-nome').value.trim();
    formCadastro.reset();
    exibirMensagem(mensagemCadastro, `Cadastro recebido! Seja bem-vindo(a) ao GeekMusic, ${nome}.`, 'success');
}

function limparCadastro() {
    limparMensagem(mensagemCadastro);
}

// Registro dos eventos e inicialização
formBusca.addEventListener('submit', buscarMusicas);
btnMostrarTodas.addEventListener('click', mostrarTodas);
formCadastro.addEventListener('submit', enviarCadastro);
formCadastro.addEventListener('reset', limparCadastro);

configurarAutores();
renderizarMusicas(musicas);
