/* ==========================================================
   js/api.js — Consumo assíncrono da PokéAPI (fetch + Promise.all)
   Uso: a página de cada elemento tem um container assim:
     <div id="cards" class="grid-cards" data-tipo="fire"></div>
   O script lê o data-tipo e renderiza os cards automaticamente.
   ========================================================== */

const API_BASE = 'https://pokeapi.co/api/v2';
const QTD_CARDS = 6;          // mínimo exigido pelo manual
const TIMEOUT_MS = 10000;     // 10s para considerar falha de rede

/* ---------------- Funções utilitárias (RN) ---------------- */

// RN: nomes sempre em maiúsculas e sem hífens (ex.: "mr-mime" -> "MR MIME")
function formatarNome(nome) {
  return nome.replace(/-/g, ' ').toUpperCase();
}

// RN01: altura vem em decímetros -> metros
function converterAltura(decimetros) {
  return (decimetros / 10).toFixed(1);
}

// RN02: peso vem em hectogramas -> quilogramas
function converterPeso(hectogramas) {
  return (hectogramas / 10).toFixed(1);
}

// Pega o valor de um atributo base (hp, attack, defense, speed...)
function pegarStat(pokemon, nome) {
  const s = pokemon.stats.find(item => item.stat.name === nome);
  return s ? s.base_stat : 0;
}

// Barra de 0 a 100% (255 é o maior base stat possível)
function percentual(valor) {
  return Math.min(Math.round((valor / 255) * 100), 100);
}

// Imagem oficial, com alternativas caso o Pokémon não tenha artwork
function pegarImagem(pokemon) {
  return (
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default ||
    ''
  );
}

// Fetch com timeout e checagem de status HTTP
async function buscarJSON(url) {
  const controlador = new AbortController();
  const timer = setTimeout(() => controlador.abort(), TIMEOUT_MS);
  try {
    const resposta = await fetch(url, { signal: controlador.signal });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    return await resposta.json();
  } finally {
    clearTimeout(timer);
  }
}

/* ---------------- Montagem do card ---------------- */

function criarBarraStat(rotulo, valor) {
  return `
    <div class="stat">
      <span>${rotulo}</span>
      <div class="barra"><span style="--pct:${percentual(valor)}%"></span></div>
      <span class="valor">${valor}</span>
    </div>`;
}

function criarCard(p) {
  const nome = formatarNome(p.name);
  const img = pegarImagem(p);
  const badges = p.types
    .map(t => `<span class="badge ${t.type.name}">${t.type.name}</span>`)
    .join('');

  return `
    <article class="tcg-card">
      <header class="card-header">
        <h3><span class="num">#${p.id}</span>${nome}</h3>
        <span class="card-hp"><small>HP</small>${pegarStat(p, 'hp')}</span>
      </header>
      <div class="card-img">
        <img src="${img}" alt="Ilustração de ${nome}" loading="lazy">
      </div>
      <div class="card-types">${badges}</div>
      <p class="card-info">
        <span><strong>Alt:</strong> ${converterAltura(p.height)} m</span>
        <span><strong>Peso:</strong> ${converterPeso(p.weight)} kg</span>
      </p>
      <div class="card-stats">
        ${criarBarraStat('ATK', pegarStat(p, 'attack'))}
        ${criarBarraStat('DEF', pegarStat(p, 'defense'))}
        ${criarBarraStat('SPD', pegarStat(p, 'speed'))}
      </div>
    </article>`;
}

/* ---------------- Estados visuais ---------------- */

function mostrarLoading(container) {
  container.setAttribute('aria-busy', 'true');
  container.innerHTML = `
    <div class="estado loading" role="status">
      <div class="pokebola"></div>
      <p>Invocando cartas elementais...</p>
    </div>`;
}

function mostrarErro(container, erro, tipo) {
  container.setAttribute('aria-busy', 'false');
  const offline = !navigator.onLine;
  const motivo = offline
    ? 'Você parece estar sem conexão com a internet.'
    : erro.name === 'AbortError'
      ? 'A PokéAPI demorou demais para responder.'
      : 'Falha ao conectar com os servidores da PokéAPI.';

  container.innerHTML = `
    <div class="estado erro" role="alert">
      <strong>Ops! Não foi possível carregar as cartas.</strong>
      <p>${motivo}</p>
      <button class="btn" type="button" id="btn-tentar-novamente">Tentar novamente</button>
    </div>`;
  console.error('[PokéCards] Erro ao carregar tipo', tipo, erro);

  document.getElementById('btn-tentar-novamente')
    .addEventListener('click', () => carregarCardsPorTipo(tipo, container.id));
}

/* ---------------- Função principal ---------------- */

async function carregarCardsPorTipo(tipo, idContainer) {
  const container = document.getElementById(idContainer);
  if (!container) return;
  mostrarLoading(container);

  try {
    // 1) Lista de Pokémon do tipo (ex.: fire)
    const dadosTipo = await buscarJSON(`${API_BASE}/type/${tipo}`);
    const primeiros = dadosTipo.pokemon.slice(0, QTD_CARDS);

    // 2) Detalhes dos 6 em paralelo
    const pokemons = await Promise.all(
      primeiros.map(item => buscarJSON(item.pokemon.url))
    );

    // 3) Renderiza
    container.innerHTML = pokemons.map(criarCard).join('');
    container.setAttribute('aria-busy', 'false');
  } catch (erro) {
    mostrarErro(container, erro, tipo);
  }
}

/* ---------------- Inicialização automática ---------------- */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('[data-tipo]');
  if (container) carregarCardsPorTipo(container.dataset.tipo, container.id);
});
