const produtos = [
  {
    id: 1,
    nome: "Tênis Esportivo",
    preco: 199.90,
    categoria: "Esportivo",
    descricao: "Tênis esportivo confortável, ideal para caminhadas, atividades físicas e para acompanhar sua rotina.",
    imagem: "./imgs/tv.jpg",
    alt: "Tênis esportivo vermelho"
  },
  {
    id: 2,
    nome: "Sandália Feminina",
    preco: 129.90,
    categoria: "Sandália",
    descricao: "Sandália feminina versátil, com visual elegante e confortável para passeios e momentos especiais.",
    imagem: "./imgs/sandlia.jpg",
    alt: "Sandália feminina"
  },
  {
    id: 3,
    nome: "Tênis Casual",
    preco: 159.90,
    categoria: "Casual",
    descricao: "Tênis casual para o dia a dia. Combina com diferentes looks e oferece praticidade e estilo.",
    imagem: "./imgs/casuall.jpg",
    alt: "Tênis casual"
  }
];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function obterQuantidadeCarrinho() {
  return Number(localStorage.getItem("passoFirmeCarrinho") || 0);
}

function atualizarCarrinho() {
  const elemento = document.getElementById("quantidade");
  if (elemento) elemento.textContent = obterQuantidadeCarrinho();
}

function adicionarCarrinho(id) {
  const produto = produtos.find(item => item.id === Number(id));
  if (!produto) return;
  const novaQuantidade = obterQuantidadeCarrinho() + 1;
  localStorage.setItem("passoFirmeCarrinho", novaQuantidade);
  atualizarCarrinho();
  alert(`${produto.nome} foi adicionado ao carrinho!`);
}

function criarCard(produto) {
  const article = document.createElement("article");
  article.className = "produto";
  article.innerHTML = `
    <a class="produto-imagem" href="detalhes.html?id=${produto.id}">
      <img src="${produto.imagem}" alt="${produto.alt}">
    </a>
    <div class="produto-conteudo">
      <span class="categoria">${produto.categoria}</span>
      <h3>${produto.nome}</h3>
      <p class="preco">${formatarPreco(produto.preco)}</p>
      <a class="link-detalhes" href="detalhes.html?id=${produto.id}">Ver detalhes →</a>
      <button type="button" class="btn" data-adicionar="${produto.id}">Adicionar ao carrinho</button>
    </div>`;
  article.querySelector("[data-adicionar]").addEventListener("click", () => adicionarCarrinho(produto.id));
  return article;
}

function renderizarDestaques() {
  const area = document.getElementById("destaques");
  if (!area) return;
  produtos.slice(0, 3).forEach(produto => area.appendChild(criarCard(produto)));
}

function renderizarProdutos(lista = produtos) {
  const area = document.getElementById("lista-produtos");
  const mensagem = document.getElementById("mensagem-vazia");
  if (!area) return;
  area.innerHTML = "";
  lista.forEach(produto => area.appendChild(criarCard(produto)));
  if (mensagem) mensagem.hidden = lista.length !== 0;
}

function configurarBusca() {
  const formulario = document.getElementById("busca");
  const campo = document.getElementById("termo");
  if (!formulario || !campo) return;
  formulario.addEventListener("submit", event => {
    event.preventDefault();
    const termo = campo.value.trim().toLocaleLowerCase("pt-BR");
    const encontrados = produtos.filter(produto =>
      produto.nome.toLocaleLowerCase("pt-BR").includes(termo) ||
      produto.categoria.toLocaleLowerCase("pt-BR").includes(termo)
    );
    renderizarProdutos(encontrados);
  });
  campo.addEventListener("input", () => {
    if (!campo.value.trim()) renderizarProdutos();
  });
}

function renderizarDetalhe() {
  const area = document.getElementById("detalhe-produto");
  if (!area) return;
  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");
  const produto = produtos.find(item => item.id === Number(id));

  if (!produto) {
    area.innerHTML = `<div class="nao-encontrado"><h1>Produto não encontrado</h1><p>Não encontramos esse calçado em nosso catálogo.</p><a class="btn" href="produtos.html">Voltar para produtos</a></div>`;
    return;
  }

  area.innerHTML = `
    <div class="detalhe-foto"><img src="${produto.imagem}" alt="${produto.alt}"></div>
    <div class="detalhe-info">
      <span class="categoria">${produto.categoria}</span>
      <h1>${produto.nome}</h1>
      <p>${produto.descricao}</p>
      <p class="preco preco-grande">${formatarPreco(produto.preco)}</p>
      <button type="button" class="btn" id="adicionar-detalhe">Adicionar ao carrinho</button>
    </div>`;
  document.getElementById("adicionar-detalhe").addEventListener("click", () => adicionarCarrinho(produto.id));
}

window.addEventListener("DOMContentLoaded", atualizarCarrinho);
