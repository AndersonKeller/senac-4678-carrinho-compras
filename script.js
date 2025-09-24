import { items } from "./data.js"
const carrinho = []
function init(){
    const body = document.querySelector("body")    //h1 titulo
    const h1 = document.createElement("h1")
    console.log(h1)
    h1.innerText = "Carrinho de compras"
    h1.classList.add("title")
    h1.setAttribute("data","data")
    //h1.removeAttribute("data")
    h1.id = "title"
    h1.addEventListener("click",()=>{
        h1.classList.toggle("title")
        //h1.remove()
    })
    
    
    //h1 titulo

    //header
    const header = document.createElement("header")
    header.appendChild(h1)

    //header
    //main
    const main = document.createElement("main")
    //main
    //ul 
    const ul = document.createElement("ul")
    main.append(ul)
    // main.innerHTML = `<ul class="carrinho">
    //     <p>Carrinho</p>
    // </ul>`
    body.append(header,main)
    main.insertAdjacentHTML("beforeend",`<ul class="carrinho">
        <p>Carrinho</p>
    </ul>`)
    //ul
    montarItems()
}
init()

function montarItems(){
    console.log("montar items")
    const ul = document.querySelector("ul")
    
    items.forEach((item)=>{
        const li = document.createElement("li")
        const nome = document.createElement("p")
        const preco = document.createElement("p")
        preco.innerText = item.preco
        nome.innerText = item.nome
        li.append(nome,preco)

        const button = document.createElement("button")
        button.innerText = "Comprar"
        button.classList.add("btn_item")
        button.addEventListener("click",()=>{
            console.log("comprar",item)
            carrinho.push(item)
            console.log("carrinho")
            montarCarrinho()
        })
        li.append(button)

        ul.append(li)
    })
}
function montarCarrinho(){
    console.log("montar carrinho",carrinho)
    const ulcarrinho = document.querySelector(".carrinho")
    console.log("ul carrinho",ulcarrinho)
    ulcarrinho.innerHTML = "<p>Carrinho</p>"
    carrinho.forEach((item,index)=>{
        const li = document.createElement("li")
         const nome = document.createElement("p")
        const preco = document.createElement("p")
        preco.innerText = item.preco
        nome.innerText = item.nome
        li.append(nome,preco)
        
        const button = document.createElement("button")
        button.innerText = "Excluir"
         button.classList.add("btn_item")
            button.addEventListener("click",()=>{
                li.remove()
                carrinho.splice(index,1)
            })

         li.append(button)
         ulcarrinho.append(li)
    })
}

//métodos de array
// foreach - método igual ao for, 
// percorre um array, e não retorna nada 

const list = [1,2,3,4,6]
const resultado = list.forEach((item)=>{
    return item*2
})
console.log(resultado,"resultado")
const resultadoMap = list.map((item)=>{
    return item*2
})
console.log(resultadoMap,"resultado")
// map - percorre um array, e executa a callback passada
// retorna sempre um array do mesmo tamanho

const resultadoFilter = list.filter((item)=>{
    return item%90===0
})
console.log(resultadoFilter,"filter")
//filter - percorre um array, executa a callback e 
//e retorna somente os item que passarem na condicao, sempre em array

const resultadoFind = list.find((item)=>{
    return item%2===0
})
console.log(resultadoFind,"find")

//find - percorre um array, executa a callback e retorna
// o primeiro item que passar na condição, se não achar retorna undefined

const resultadoFindIndex = list.findIndex((item)=>{
    return item%2===0
})
console.log(resultadoFindIndex,"findIndex")
//findIndex - percorre um array, executa a callback e retorna
// o index do primeiro item que passar na condição,
//se ele não achar, retorna -1