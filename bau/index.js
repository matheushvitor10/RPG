
class Item {
    constructor(id, nome, preco, categoria, quantidade, imagem) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.imagem = imagem;
    }

    
    calcularSubtotal() {
        return this.preco * this.quantidade;
    }
}

const inventarioOriginal = [
    new Item(1, "Espada de Aço Valiriano", 500, "Equipamento", 1, "2.jpg"),
    new Item(2, "Escudo de Carvalho", 180, "Equipamento", 4, "3.jpg"),
    new Item(3, "Poção de Cura Maior", 50, "Poções", 10, "4.jpg"),
    new Item(4, "Elixir de Mana Azul", 75, "Poções", 2, "5.jpg")
];

let mochilaTrabalho = [...inventarioOriginal];

let larguraJanela = window.innerWidth;
let alturaJanela = window.innerHeight;


function desenharMochilaNaTela(listaItens) {
    const esteiraMagica = document.getElementById("esteiraMagica");
    esteiraMagica.innerHTML = ""; 

    listaItens.forEach(item => {
        
        const cardItem = document.createElement("div");
        cardItem.classList.add("card-item");

        
        if (item.quantidade < 3) {
            cardItem.classList.add("critico");
        }

        
        const tagAcabando = item.quantidade < 3 ? `<span class="tag-alerta">ACABANDO!</span>` : "";


        cardItem.innerHTML = `
            ${tagAcabando}
            <img src="img/${item.imagem}" alt="${item.nome}" onerror="this.src='https://placehold.co/220x150/29292e/e1e1e6?text=${item.nome}';">
            <div>
                <span class="badge-categoria">${item.categoria}</span>
                <h3>${item.nome}</h3>
                <p>Preço unitário: <span style="color:#e1b12c">${item.preco} PO</span></p>
                <p>Qtd no Baú: <strong>${item.quantidade}</strong></p>
            </div>
            <p style="margin-top: 15px; font-weight: bold;">Subtotal: ${(item.calcularSubtotal())} PO</p>
        `;

        esteiraMagica.appendChild(cardItem);
    });
}


const formAdicionarItem = document.getElementById("formAdicionarItem");
formAdicionarItem.addEventListener("submit", function(evento) {
    evento.preventDefault(); 

    const nome = document.getElementById("nome").value;
    const precoBruto = document.getElementById("preco").value;
    const quantidadeBruta = document.getElementById("quantidade").value;
    const categoria = document.getElementById("categoria").value;
    const imagem = document.getElementById("imagem").value;

    const precoTratado = Number(precoBruto);
    const quantidadeTratada = Number(quantidadeBruta);

    const novoId = Date.now();

   
    const novoItem = new Item(novoId, nome, precoTratado, categoria, quantidadeTratada, imagem);


    mochilaTrabalho.push(novoItem);
    desenharMochilaNaTela(mochilaTrabalho);

    
    formAdicionarItem.reset();
});

window.onresize = function() {
    larguraJanela = window.innerWidth;
    alturaJanela = window.innerHeight;

    const painelDimensoes = document.getElementById("painelDimensoes");
    painelDimensoes.textContent = `Dimensões da Janela: ${larguraJanela}px de Largura X ${alturaJanela}px de Altura`;
};


const btnPechincha = document.getElementById("btnPechincha");
btnPechincha.addEventListener("click", function() {

    mochilaTrabalho = mochilaTrabalho.map(item => {
        const novoPrecoComDesconto = item.preco * 0.90; 
        return new Item(item.id, item.nome, novoPrecoComDesconto, item.categoria, item.quantidade, item.imagem);
    });

    desenharMochilaNaTela(mochilaTrabalho);
});


const btnVisaoAlquimica = document.getElementById("btnVisaoAlquimica");
btnVisaoAlquimica.addEventListener("click", function() {
  
    const itensFiltrados = mochilaTrabalho.filter(item => item.categoria === "Poções");
    desenharMochilaNaTela(itensFiltrados);
});


const btnRestaurar = document.getElementById("btnRestaurar");
btnRestaurar.addEventListener("click", function() {
    desenharMochilaNaTela(mochilaTrabalho);
});

const btnContarOuro = document.getElementById("btnContarOuro");
const painelResultadoOuro = document.getElementById("painelResultadoOuro");

btnContarOuro.addEventListener("click", function() {

    painelResultadoOuro.className = "";

    if (mochilaTrabalho.length > 0 && larguraJanela > 480) {
        let ouroPatrimonialTotal = 0;

        for (let i = 0; i < mochilaTrabalho.length; i++) {
            ouroPatrimonialTotal += mochilaTrabalho[i].calcularSubtotal();
        }


        painelResultadoOuro.classList.add("sucesso-ouro");
        painelResultadoOuro.innerHTML = `🪙 O valor total transportado por Valdrik é de <strong>${ouroPatrimonialTotal.toFixed(2)}</strong> moedas de ouro!`;
    } else {
  
        painelResultadoOuro.classList.add("erro-ouro");
        painelResultadoOuro.textContent = "Erro: Tela muito pequena para abrir o baú!";
    }
});


window.onload = function() {
    window.onresize(); 
    desenharMochilaNaTela(mochilaTrabalho);
};