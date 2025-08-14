/* 
    JavaScript NÃO é JAVA

    Lógica de Programação
     - Aprender a falar com o computador
    Algoritmo
     - Receita de Bolo

     Algoritmo

     [x] Colocar os Produtos na Tela
       [x] Saber quem são os produtos
       [x] Onde colocar os Produtos
       [x] Estilizar os produtos
     [x] Filtrar Produtos pelo Input
       [x] Quando algo foi digitado no input
       [x] Filtrar os produtos que contenham a palavra Chave
       [x] Colocar os Produtos Filtrados na Tela   
     [ ] Filtrar Produtos pelo Menu
       [x] Saber quando o botão foi clicado
       [ ] Qual botão foi clicado
       [ ] Trocar o CSS do botão clicado  
       [ ] Filtrar os Produtos de acordo com a Categoria
       [ ] Colocar os Produtos Filtrados na Tela         

    Variáveis
      É um pedacinho da memória do computador
      que você pode guardar o que quiser
    
    Funções
      Um pedacinho de código, que
      só é executado quando é chamado
    
    console.log() - Ferramenta ver o nosso código
    Laços de Repetição - (forEach)
    Templete String
    Eventos
    Seletores - querySelecton
    Estrutura de Dados
      Array(matriz) - Caixa, onde podemos colocar vários dados
      Objeto - organizar melhor as informações

      HTML = document
      querySelector = Seletor

*/

let textoPesquisa = ""
let categoriaAtual = "all" // todos
let produtos = [
    {
        id: 1,
        nome: "iPhone 15 Pro",
        categoria: "smartphones",
        preco: 7999,
        precoOriginal: 8999,
        desconto: 11,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
        descricao: "Smartphone Apple com câmera avançada"
    },
    {
        id: 2,
        nome: "MacBook Air M2",
        categoria: "laptops",
        preco: 8999,
        precoOriginal: 10999,
        desconto: 18,
        imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        descricao: "Notebook Apple ultrafino e potente"
    },
    {
        id: 3,
        nome: "AirPods Pro",
        categoria: "headphones",
        preco: 1899,
        precoOriginal: 2299,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        descricao: "Fones sem fio com cancelamento de ruído"
    },
    {
        id: 4,
        nome: "Samsung Galaxy S24",
        categoria: "smartphones",
        preco: 5499,
        precoOriginal: 6299,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        descricao: "Smartphone Samsung com tela AMOLED"
    },
    {
        id: 5,
        nome: "Apple Watch Series 9",
        categoria: "smartwatch",
        preco: 3299,
        precoOriginal: 3799,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400",
        descricao: "Relógio inteligente com monitoramento"
    },
    {
        id: 6,
        nome: "Teclado Mecânico",
        categoria: "accessories",
        preco: 499,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
        descricao: "Teclado mecânico RGB para gamers"
    },
    {
        id: 7,
        nome: "Sony WH-1000XM5",
        categoria: "headphones",
        preco: 2499,
        precoOriginal: 2999,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        descricao: "Fone com cancelamento de ruído"
    },
    {
        id: 8,
        nome: "Dell XPS 13",
        categoria: "laptops",
        preco: 7999,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
        descricao: "Notebook Windows premium"
    }
];


let containerProdutos = document.querySelector(".products-container")
let input = document.querySelector(".search-input")
let todosBotoes = document.querySelectorAll(".category-btn")


function mostrarProdutos() {
    let htmlProdutos = ""

    let produtosFiltrados = produtos.filter(prd => {

        let passouCategoria = (categoriaAtual === "all" || prd.categoria === categoriaAtual)

        let passouPesquisa = prd.nome.toLowerCase().includes(textoPesquisa.toLowerCase())

        return passouPesquisa && passouCategoria
    })


    produtosFiltrados.forEach(prd => {

        htmlProdutos = htmlProdutos + `   
           <div class="product-card">
                <img class="product-img" src="${prd.imagem}" alt="${prd.nome}">
                <div class="product-info">
                    <h3 class="product-name">${prd.nome}</h3>
                    <p class="product-description">${prd.descricao}</p>
                    <p class="product-price">R$ ${prd.preco}</p>
                    <button class="product-button">Ver Datalhes</button>
                </div>
            </div>
        `
    })

    containerProdutos.innerHTML = htmlProdutos
}

function pesquisar() {
    textoPesquisa = input.value

    mostrarProdutos()
}

function trocarCategoria(categoria) {
    categoriaAtual = categoria

    todosBotoes.forEach(botao => {
        botao.classList.remove("active")

        if (botao.getAttribute("data-category") === categoria) {
            botao.classList.add("active")
        }
    })

    mostrarProdutos()
}



window.addEventListener('DOMContentLoaded', () => {

    // Mostrar todos os produtos
    mostrarProdutos()

    // Ouvinte de Eventos no Input
    input.addEventListener('input', pesquisar)

    // Ouvinte de Eventos em TODOS os Botões
    todosBotoes.forEach(botao => {

        botao.addEventListener('click', () => {
            let categoria = botao.getAttribute("data-category")

            trocarCategoria(categoria)

        })

    })

})





