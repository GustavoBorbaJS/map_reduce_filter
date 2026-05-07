const produtos = [

    {id: 1, nome: 'smartphone', preco: 2000.99, temDesconto: true, quantidade: 10},
    {id: 2, nome: 'notebook', preco: 5000.00, temDesconto: false, quantidade: 5},
    {id: 3, nome: 'tablet', preco: 1500.50, temDesconto: true, quantidade: 8},
    {id: 4, nome: 'monitor', preco: 800.75, temDesconto: false, quantidade: 12},
    {id: 5, nome: 'teclado', preco: 150.25, temDesconto: true, quantidade: 20}

];

const novosProdutos = produtos.map(produto =>{

   const novoPreco = produto.temDesconto ? produto.preco * 0.9 : produto.preco
    

    return {

        id: produto.id,
        nome: produto.nome,
        preco: novoPreco.toLocaleString('pt-Br', {style: 'currency', currency: 'BRL'}),
        quantidade: produto.quantidade
    }
})

console.log(novosProdutos)



// FATURAMENTO GERAL:

const totalVendas = produtos.reduce((acumulador, produto) => {
    return acumulador + (produto.preco * produto.quantidade)
}, 0)


console.log(totalVendas.toLocaleString('pt-Br', {style: 'currency', currency: 'BRL'}))


//FILTRAR OS PRODUTOS EM PROMOÇÃO: 

 const produtosEmPromocao = produtos.filter(produto => produto.temDesconto)

 console.log(produtosEmPromocao)


