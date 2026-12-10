// Endereço principal da PokéAPI
const API_BASE = "https://pokeapi.co/api/v2";

// Quantidade máxima de Pokémon que serão exibidos
const QTD_CARDS = 6;


// Pega os elementos do HTML que serão utilizados no JavaScript
const container = document.querySelector("[data-tipo]");
const estadoLoading = document.getElementById("estado-loading");
const estadoErro = document.getElementById("estado-erro");
const campoMotivoErro = document.getElementById("motivo-erro");
const botaoTentarNovamente = document.getElementById("btn-tentar-novamente");
const modeloCard = document.getElementById("modelo-card");
const modeloBadge = document.getElementById("modelo-badge");
const botaoRandomizar = document.getElementById("btn-randomizar");


// Função responsável por buscar os dados na API
async function buscarDados(url) {

    // Faz uma requisição para o endereço recebido
    const resposta = await fetch(url);

    // Verifica se a resposta da API deu certo
    if (!resposta.ok) {
        throw new Error("Erro ao buscar dados.");
    }

    // Converte a resposta da API para o formato JSON
    const dados = await resposta.json();

    // Devolve os dados recebidos
    return dados;
}


// Função responsável por embaralhar uma lista (algoritmo Fisher-Yates)
function embaralhar(lista) {

    // Faz uma cópia da lista para não alterar a original
    const copia = [...lista];

    // Percorre a lista de trás para frente
    for (let i = copia.length - 1; i > 0; i--) {

        // Sorteia uma posição entre 0 e i
        const j = Math.floor(Math.random() * (i + 1));

        // Troca os dois itens de lugar
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    // Devolve a lista embaralhada
    return copia;
}


// Função responsável por criar e preencher o card de cada Pokémon
function criarCard(pokemon) {

    // Faz uma cópia do modelo de card que está no HTML
    const card = modeloCard.content.cloneNode(true);

    // Função para encontrar os campos do card através do data-campo
    const campo = (nome) => card.querySelector(`[data-campo="${nome}"]`);

    // Pega o nome do Pokémon, substitui os hífens por espaços e coloca em maiúsculo
    const nomePokemon = pokemon.name.replace(/-/g, " ").toUpperCase();

    // Coloca o ID e o nome do Pokémon nos campos correspondentes
    campo("id").textContent = `#${pokemon.id}`;
    campo("nome").textContent = nomePokemon;

    // Procura o atributo HP dentro da lista de atributos do Pokémon
    // O find procura o item que possui o nome "hp"
    // O ?. evita erros caso o atributo não seja encontrado
    // O || 0 define o valor como zero caso não encontre o atributo
    campo("hp").textContent = pokemon.stats.find(
        (item) => item.stat.name === "hp"
    )?.base_stat || 0;

    // Converte a altura de decímetros para metros
    // O toFixed(1) deixa apenas uma casa decimal
    campo("altura").textContent = (pokemon.height / 10).toFixed(1);

    // Converte o peso de hectogramas para quilogramas
    // O toFixed(1) deixa apenas uma casa decimal
    campo("peso").textContent = (pokemon.weight / 10).toFixed(1);

    // Pega o elemento de imagem do card
    const imagem = campo("imagem");

    // Define a imagem oficial do Pokémon
    imagem.src = pokemon.sprites.other["official-artwork"].front_default;

    // Define um texto alternativo para a imagem
    imagem.alt = `Ilustração de ${nomePokemon}`;


    // Percorre todos os tipos do Pokémon
    pokemon.types.forEach((tipo) => {

        // Faz uma cópia do modelo de etiqueta de tipo do HTML
        const badge = modeloBadge.content.cloneNode(true).firstElementChild;

        // Adiciona uma classe CSS com o nome do tipo
        badge.classList.add(tipo.type.name);

        // Coloca o nome do tipo dentro da etiqueta
        badge.textContent = tipo.type.name;

        // Adiciona a etiqueta dentro do espaço de tipos do card
        campo("tipos").append(badge);
    });


    // Procura todos os elementos que possuem o atributo data-stat
    // Percorre cada um deles para preencher os atributos do Pokémon
    card.querySelectorAll("[data-stat]").forEach((linha) => {

        // Pega o nome do atributo definido no HTML
        const atributo = linha.dataset.stat;

        // Procura o valor do atributo correspondente na lista do Pokémon
        const valor = pokemon.stats.find(
            (item) => item.stat.name === atributo
        )?.base_stat || 0;

        // Coloca o valor numérico no campo correspondente
        linha.querySelector(".valor").textContent = valor;
    });

    // Devolve o card depois de preencher todas as informações
    return card;
}


// Função responsável por mostrar uma mensagem quando acontece algum erro
function exibirErro(erro) {

    // Verifica se o navegador está sem conexão com a internet
    if (!navigator.onLine) {

        // Mostra uma mensagem informando que não existe conexão
        campoMotivoErro.textContent = "Você parece estar sem conexão com a internet.";

    } else {

        // Caso contrário, informa que houve uma falha na conexão com a API
        campoMotivoErro.textContent = "Falha ao conectar com os servidores da PokéAPI.";
    }

    // Torna a área de erro visível no HTML
    estadoErro.hidden = false;
}


// Função principal responsável por buscar e mostrar os Pokémon
async function carregarCards() {

    // Trava o botão de randomizar enquanto os cards carregam
    botaoRandomizar.disabled = true;

    // Informa que o conteúdo está sendo atualizado
    container.setAttribute("aria-busy", "true");


    // Procura os cards antigos e remove cada um deles
    // Isso evita que os Pokémon anteriores continuem aparecendo
    container.querySelectorAll(".card-pokemon").forEach((card) => {
        card.remove();
    });

    // Esconde a mensagem de erro anterior
    estadoErro.hidden = true;

    // Mostra a mensagem de carregamento
    estadoLoading.hidden = false;


    // Tenta executar a busca dos Pokémon
    try {

        // Busca na API todos os Pokémon do tipo definido no HTML
        const dadosTipo = await buscarDados(
            `${API_BASE}/type/${container.dataset.tipo}`
        );

        // Embaralha a lista e seleciona apenas os 6 primeiros
        // Assim, a cada carregamento, os Pokémon mudam
        const primeirosPokemons = embaralhar(dadosTipo.pokemon).slice(0, QTD_CARDS);


        // Busca as informações completas de cada Pokémon
        // O map percorre a lista e pega o endereço individual de cada um
        // O Promise.all espera todas as buscas terminarem
        const listaPokemons = await Promise.all(
            primeirosPokemons.map((item) => buscarDados(item.pokemon.url))
        );


        // Percorre a lista de Pokémon recebida
        listaPokemons.forEach((pokemon) => {

            // Cria o card de cada Pokémon e adiciona dentro do container
            container.append(criarCard(pokemon));
        });


    // Caso aconteça algum erro durante a busca, executa este bloco
    } catch (erro) {

        // Mostra o erro no console do navegador
        console.error("Erro ao carregar os Pokémon:", erro);

        // Chama a função responsável por mostrar a mensagem de erro
        exibirErro(erro);


    // Executa este bloco quando a busca terminar, dando certo ou errado
    } finally {

        // Libera o botão de randomizar de novo
        botaoRandomizar.disabled = false;

        // Esconde a mensagem de carregamento
        estadoLoading.hidden = true;

        // Informa que a atualização do conteúdo terminou
        container.setAttribute("aria-busy", "false");
    }
}


// Verifica se o container dos cards existe no HTML
if (container) {

    // Adiciona um evento de clique ao botão para tentar buscar novamente
    botaoTentarNovamente.addEventListener("click", carregarCards);

    // Adiciona um evento de clique ao botão que sorteia novos Pokémon
    botaoRandomizar.addEventListener("click", carregarCards);

    // Executa a função principal assim que a página carregar o JavaScript
    carregarCards();
}