class Produto {
    constructor(n, desc, cat, prec, img, i) {
        this.nome = n;
        this.descricao = desc;
        this.categoria = cat;
        this.preco = prec;
        this.imagem = img;
        this.id = i;
    }

    card() {
        let article = document.createElement("article");
        article.classList.add("produto");
        article.innerHTML = `
            <img src="./imgs/${this.imagem}" />
            <div class="produto-conteudo">
                <span class="categoria">${this.categoria}</span>
                <h3>${this.nome}</h3>
                <p class="preco">R$ ${this.preco}</p>
                <a class="btn" href="detalhes.html?id=${this.id}">Ver detalhes →</a>
            </div>
        `;
        return article;
    }

    detalhe() {
        return `
            <div class="detalhe-foto">
                <img src="./imgs/${this.imagem}" />
            </div>
            <div class="detalhe-info">
                <span class="categoria">${this.categoria}</span>
                <h1>${this.nome}</h1>
                <p>${this.descricao}</p>
                <p class="preco">R$ ${this.preco}</p>
            </div>
        `;
    }
}

const p1 = new Produto("Tênis Esportivo",
    "Tênis esportivo confortável, ideal para caminhadas e atividades físicas.",
    "Esportivo", 199.90, "tv.jpg", 1);

const p2 = new Produto("Sandália Feminina",
    "Sandália versátil, elegante e confortável para passeios.",
    "Sandália", 129.90, "sandlia.jpg", 2);

const p3 = new Produto("Tênis Casual",
    "Tênis casual para o dia a dia. Combina com diferentes looks.",
    "Casual", 159.90, "casuall.jpg", 3);

const lista = [p1, p2, p3];

// Página inicial (as 3 imagens)
let destaques = document.getElementById("destaques");
if (destaques) {
    for (let i = 0; i < lista.length; i++) {
        destaques.appendChild(lista[i].card());
    }
}

// Página de produtos
let area = document.getElementById("lista-produtos");
if (area) {
    for (let i = 0; i < lista.length; i++) {
        area.appendChild(lista[i].card());
    }
}

// Página de detalhes
let areaDetalhe = document.getElementById("detalhe-produto");
if (areaDetalhe) {
    let params = new URLSearchParams(window.location.search);
    let id = params.get("id");
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id == id) {
            areaDetalhe.innerHTML = lista[i].detalhe();
        }
    }
}