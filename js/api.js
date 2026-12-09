// js/api.js — Preenche os cards (modelos do HTML) com os dados da PokéAPI
// O HTML guarda toda a estrutura; aqui só definimos os valores.
// Uso: <div id="cards" class="grid-cards" data-tipo="fire"></div>

const API_BASE = "https://pokeapi.co/api/v2";
const QTD_CARDS = 6;
const TIMEOUT_MS = 10000;

const container = document.querySelector("[data-tipo]"); //---
const estadoLoading = document.getElementById("estado-loading");
const estadoErro = document.getElementById("estado-erro");
const campoMotivoErro = document.getElementById("motivo-erro");
const botaoTentarNovamente = document.getElementById("btn-tentar-novamente");
const modeloCard = document.getElementById("modelo-card");
const modeloBadge = document.getElementById("modelo-badge");

// RN: nomes em maiúsculas e sem hífens (ex.: "mr-mime" -> "MR MIME")
const formatarNome = (nome) => nome.replace(/-/g, " ").toUpperCase(); //---

// RN01 e RN02: altura (dm) -> metros e peso (hg) -> kg
const dividirPorDez = (valor) => (valor / 10).toFixed(1);  //---

const pegarStat = (p, nome) =>
    p.stats.find((item) => item.stat.name === nome)?.base_stat ?? 0;

// Barra de 0 a 100% (255 é o maior base stat possível)
const percentual = (valor) => Math.min(Math.round((valor / 255) * 100), 100);

async function buscarJSON(url) {
    const resposta = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });

    if (!resposta.ok) {
        throw new Error(`HTTP ${resposta.status}`);
    }

    return resposta.json();
}

function criarCard(p) {
    const card = modeloCard.content.cloneNode(true);
    const campo = (nome) => card.querySelector(`[data-campo="${nome}"]`);
    const nome = formatarNome(p.name);

    campo("id").textContent = `#${p.id}`;
    campo("nome").textContent = nome;
    campo("hp").textContent = pegarStat(p, "hp");
    campo("altura").textContent = dividirPorDez(p.height);
    campo("peso").textContent = dividirPorDez(p.weight);

    const imagem = campo("imagem");
    imagem.src =
        p.sprites.other?.["official-artwork"]?.front_default ||
        p.sprites.front_default ||
        "";
    imagem.alt = `Ilustração de ${nome}`;

    p.types.forEach((t) => {
        const badge = modeloBadge.content.cloneNode(true).firstElementChild;
        badge.classList.add(t.type.name);
        badge.textContent = t.type.name;
        campo("tipos").append(badge);
    });

    card.querySelectorAll("[data-stat]").forEach((linha) => {
        const valor = pegarStat(p, linha.dataset.stat);
        linha.querySelector(".valor").textContent = valor;
        linha.querySelector(".barra span").style.setProperty("--pct", `${percentual(valor)}%`);
    });

    return card;
}

function exibirErro(erro) {
    campoMotivoErro.textContent = !navigator.onLine
        ? "Você parece estar sem conexão com a internet."
        : erro.name === "TimeoutError"
            ? "A PokéAPI demorou demais para responder."
            : "Falha ao conectar com os servidores da PokéAPI.";

    estadoErro.hidden = false;
}

async function carregarCards() {
    container.setAttribute("aria-busy", "true");
    container.querySelectorAll(".tcg-card").forEach((card) => card.remove());
    estadoErro.hidden = true;
    estadoLoading.hidden = false;

    try {
        const dadosTipo = await buscarJSON(`${API_BASE}/type/${container.dataset.tipo}`);
        const primeiros = dadosTipo.pokemon.slice(0, QTD_CARDS);
        const pokemons = await Promise.all(
            primeiros.map((item) => buscarJSON(item.pokemon.url))
        );

        container.append(...pokemons.map(criarCard));
    } catch (erro) {
        console.error("Falha ao carregar o tipo:", container.dataset.tipo, erro);
        exibirErro(erro);
    } finally {
        estadoLoading.hidden = true;
        container.setAttribute("aria-busy", "false");
    }
}

if (container) {
    botaoTentarNovamente.addEventListener("click", carregarCards);
    carregarCards();
}
 